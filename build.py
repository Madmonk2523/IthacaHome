"""Validate the static site without changing any files."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
PAGES = sorted(ROOT.glob("*.html"))
EXPECTED = {"index","plaza-east","summerhill","neighborhood","contact","privacy","es","fr","pt","zh","hi"}

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.file = file
        self.tags = Counter()
        self.ids = Counter()
        self.links = []
        self.assets = set()
        self.in_main = False
        self.photos = []
        self.feed(file.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        self.tags[tag] += 1
        if tag == "main":
            self.in_main = True
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in {"img","script"} and attrs.get("src"):
            self.assets.add(attrs["src"])
            if tag == "img" and self.in_main:
                self.photos.append(attrs["src"])
        if tag == "source" and attrs.get("srcset"):
            self.assets.update(item.strip().split()[0] for item in attrs["srcset"].split(",") if item.strip())
        if tag == "link" and attrs.get("rel") in {"stylesheet","icon"} and attrs.get("href"):
            self.assets.add(attrs["href"])

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False

def local_target(source, path):
    if not path:
        return source
    if path == "/":
        return ROOT / "index.html"
    return ((ROOT if path.startswith("/") else source.parent) / unquote(path.lstrip("/"))).resolve()

pages = {path:Page(path) for path in PAGES}
assert EXPECTED.issubset({p.stem for p in pages}), "Missing a required page"
for path, page in pages.items():
    assert page.tags["main"] == 1 and page.tags["h1"] == 1, f"{path.name}: expected one main and h1"
    assert max(page.ids.values(), default=1) == 1, f"{path.name}: duplicate IDs"
    for url in page.assets:
        parts = urlsplit(url)
        if parts.scheme or parts.netloc:
            continue
        assert local_target(path, parts.path).is_file(), f"{path.name}: missing asset {url}"
    for url in page.links:
        parts = urlsplit(url)
        if parts.scheme or parts.netloc:
            continue
        target = local_target(path, parts.path)
        assert target.is_file(), f"{path.name}: missing page or file {url}"
        if target in pages and parts.fragment:
            assert unquote(parts.fragment) in pages[target].ids, f"{path.name}: missing anchor {url}"

english_photos = Counter(local_target(p.file, urlsplit(url).path) for p in pages.values() if p.file.stem not in {"es","fr","pt","zh","hi"} for url in p.photos)
assert max(english_photos.values(),default=1) == 1, "Duplicate English-site photos"
print(f"OK: {len(pages)} pages, with local assets, internal anchors and distinct English-site photos.")

