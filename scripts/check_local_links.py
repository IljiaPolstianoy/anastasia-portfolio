"""Check local site references with Linux-style casing and a Pages project prefix."""

from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit, unquote


ROOT = Path(__file__).resolve().parents[1]
PREFIX = "/repository-name/"
PAGES = [Path("index.html"), Path("projects/one-wheel/index.html")]
ASSET = re.compile(r"(?<![\w/])(?:\.\./|\./)?(?:assets|projects)/[\w./-]+\.(?:html|css|js|jpg|jpeg|png|webp|svg|mp4|pdf|xlsx)")
CSS_URL = re.compile(r"url\(\s*['\"]?([^)'\"]+)")
JS_IMPORT = re.compile(r"\bimport\s*(?:[^;]*?\sfrom\s*)?['\"]([^'\"]+)['\"]")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"])
        for attr in ("href", "src", "poster", "srcset"):
            if values.get(attr):
                candidates = (part.strip().split()[0] for part in values[attr].split(",")) if attr == "srcset" else [values[attr]]
                self.references.extend((tag, candidate) for candidate in candidates)
        if values.get("style"):
            self.references.extend((tag + " style", match) for match in CSS_URL.findall(values["style"]))


pages = {}
for page in PAGES:
    parser = PageParser()
    parser.feed((ROOT / page).read_text(encoding="utf-8"))
    pages[page] = parser

errors = []
checked = 0


def check(origin, reference, kind):
    global checked
    if reference.startswith(("http:", "https:", "mailto:", "tel:", "data:", "javascript:")):
        return
    if reference.startswith("/"):
        errors.append(f"{origin}: domain-root path: {reference}")
        return
    source_url = PREFIX + origin.as_posix()
    resolved = urlsplit(urljoin(source_url, reference))
    if not resolved.path.startswith(PREFIX):
        errors.append(f"{origin}: escapes project prefix: {reference}")
        return
    relative = unquote(resolved.path[len(PREFIX):])
    target = Path(relative)
    if not target.suffix:
        target /= "index.html"
    cursor = ROOT
    for part in target.parts:
        if not cursor.is_dir() or part not in {child.name for child in cursor.iterdir()}:
            errors.append(f"{origin}: missing or wrong case: {reference} -> {target}")
            return
        cursor /= part
    if not cursor.is_file():
        errors.append(f"{origin}: not a file: {reference}")
        return
    if resolved.fragment and target in pages and resolved.fragment not in pages[target].ids:
        errors.append(f"{origin}: missing anchor: {reference}")
    checked += 1


for page, parser in pages.items():
    for kind, reference in parser.references:
        check(page, reference, kind)

for path in sorted((ROOT / "assets").rglob("*")) + sorted((ROOT / "projects").rglob("*")):
    if not path.is_file() or path.suffix not in (".css", ".js"):
        continue
    origin = path.relative_to(ROOT)
    content = path.read_text(encoding="utf-8")
    if path.suffix == ".css":
        for reference in CSS_URL.findall(content):
            check(origin, reference, "CSS url")
    else:
        for reference in JS_IMPORT.findall(content):
            check(origin, reference, "JS import")
        # These runtime references are document-relative, unlike imports.
        document = PAGES[1] if origin.parts[:2] == ("projects", "one-wheel") else PAGES[0]
        for reference in ASSET.findall(content):
            check(document, reference, "JS runtime")

for reference in ("projects/one-wheel/index.html", "projects/one-wheel/index.html#audit",
                  "projects/one-wheel/index.html#strategy", "projects/one-wheel/index.html#calendar",
                  "projects/one-wheel/index.html#examples", "projects/one-wheel/index.html#metrics"):
    check(PAGES[0], reference, "iframe runtime")

print(f"Checked {checked} local references under {PREFIX}; {len(errors)} error(s).")
for error in errors:
    print(error)
raise SystemExit(bool(errors))
