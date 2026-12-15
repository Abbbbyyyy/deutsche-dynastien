"""Build a static archive, optional delta, and a self-contained HTML edition."""
from pathlib import Path
import argparse
import base64
import hashlib
import html
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = 'FILES.sha256'
BUNDLE = 'Deutsche-Dynastien-Sites.zip'


def assets(dist):
    names = []
    for p in sorted(dist.rglob('*')):
        if p.is_symlink():
            raise ValueError(f'Unexpected symbolic link {p.name}')
        if not p.is_file() or any(part.startswith('.') for part in p.relative_to(dist).parts):
            continue
        if p.suffix not in {'.html', '.js', '.css', '.webp', '.woff2', '.txt', '.sha256'}:
            raise ValueError(f'Unexpected file {p.name}')
        names.append(p.relative_to(dist).as_posix())
    return names


def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def archive(target, dist, names):
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=9) as z:
        for name in sorted(names):
            item = ZipInfo(name, (2026, 12, 15, 0, 0, 0))
            item.external_attr = 0o100644 << 16
            item.create_system = 3
            z.writestr(item, (dist / name).read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(target) as z:
        assert z.testzip() is None
        assert set(z.namelist()) == set(names)
        for name in names:
            assert z.read(name) == (dist / name).read_bytes()


def inline_version(dist, target):
    def data(match):
        name = match.group(0)
        typ = 'font/woff2' if name.endswith('woff2') else 'image/webp'
        return 'data:' + typ + ';base64,' + base64.b64encode((dist / name).read_bytes()).decode('ascii')

    def local(text):
        return re.sub(r'art/(?:portraits/)?[A-Za-z0-9_.-]+\.(?:webp|woff2)', data, text)

    def script(match):
        name = match.group(1)
        source = (dist / name).read_text(encoding='utf8')
        if name == 'catalog.js':
            source += '\n' + '\n'.join(p.read_text(encoding='utf8') for p in sorted((dist / 'gallery').glob('*.js')))
        if name == 'portraits.js':
            # All volumes are available before the first render.
            source = source[:source.index('const fetching=')] + (
                "function readPlate(q){return Promise.resolve(ATLAS.embedded[q]||'')}\n"
            ) + source[source.index('function missingPhoto'):]
        if name != 'atlas.js':
            source = local(source)
        source = re.sub(r'</script', lambda _: r'<\/script', source, flags=re.I)
        return f'<script data-source="{name}">\n{source}\n</script>'

    def sheet(match):
        name = match.group(1)
        css = local((dist / name).read_text(encoding='utf8'))
        return f'<style data-source="{name}">\n{css}\n</style>'

    page = local((dist / 'index.html').read_text(encoding='utf8'))
    page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', sheet, page)
    page = re.sub(r'<script src="([^"]+)"></script>', script, page)
    credits = '\n\n'.join(file.name + '\n' + file.read_text(encoding='utf8')
                          for file in [dist / 'README.txt', *sorted((dist / 'licenses').glob('*.txt'))])
    page = page.replace('</body>', '<template id="local-licenses"><pre>' + html.escape(credits) + '</pre></template>\n</body>')
    assert '<script src=' not in page and 'rel="stylesheet"' not in page
    assert not re.search(r'art/[\w/.-]+\.(?:webp|woff2)', page)
    target.write_text(page, encoding='utf8')


def build(dist, out, previous=None):
    if out == dist or dist in out.parents:
        raise ValueError('Choose a destination outside dist')
    out.mkdir(parents=True, exist_ok=True)
    names = [name for name in assets(dist) if name != MANIFEST]
    sums = {name: digest(dist / name) for name in names}
    (dist / MANIFEST).write_text(''.join(f'{hexdigest}  {name}\n' for name, hexdigest in sums.items()), encoding='utf8')
    names.append(MANIFEST)
    archive(out / BUNDLE, dist, names)
    inline_version(dist, out / '德意志王朝志.html')
    print(f'{len(names)} files · manifest {digest(dist / MANIFEST)}')
    if previous:
        if not (previous / 'index.html').is_file():
            raise ValueError('Previous root must contain index.html')
        if set(assets(previous)) - set(names):
            raise ValueError('A delta would leave obsolete files. Use the complete archive.')
        changed = [name for name in names if name == MANIFEST or not (previous / name).is_file()
                   or digest(previous / name) != sums[name]]
        archive(out / 'Deutsche-Dynastien-Galerie-Update.zip', dist, changed)
        print(f'{len(changed)} files changed or new')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', type=Path, default=ROOT / 'dist')
    parser.add_argument('--out', type=Path, default=ROOT / 'release')
    parser.add_argument('--previous', type=Path)
    options = parser.parse_args()
    build(options.dist.resolve(), options.out.resolve(), options.previous)

