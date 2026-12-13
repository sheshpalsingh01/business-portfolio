"""Check generated pages, canonical URLs, crawl paths, and schema relationships."""
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / "data/business.json").read_text())
BASE = CONFIG["siteUrl"].rstrip("/") + "/"


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.ids = []
        self.links = []
        self.meta = {}
        self.canonical = []
        self.headings = []
        self.chunks = []
        self.title = ""
        self.graph = []
        self.capture = ""
        self.lang = ""
        self.feed(file.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang")
        if "id" in a:
            self.ids.append(a["id"])
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capture = tag
            self.chunks = []
        if tag in ("h1", "h2", "h3", "h4"):
            self.headings.append(int(tag[1]))
        if tag == "meta":
            self.meta[a.get("name", a.get("property"))] = a.get("content")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a["href"])
        if tag == "img":
            assert {"width", "height", "alt"} <= a.keys(), a
        if tag in ("a", "link", "script", "img"):
            url = a.get("href", a.get("src"))
            if url is not None:
                self.links.append((tag, url))

    def handle_data(self, text):
        if self.capture:
            self.chunks.append(text)

    def handle_endtag(self, tag):
        if self.capture != tag:
            return
        content = "".join(self.chunks)
        if tag == "script":
            data = json.loads(content)
            assert data["@context"] == "https://schema.org"
            self.graph.extend(data["@graph"])
        else:
            self.title = content.strip()
        self.capture = ""


def check():
    urls = [el.text for el in ElementTree.parse(ROOT / "sitemap.xml").iterfind(".//{*}loc")]
    pages = {}
    for file in ROOT.rglob("*.html"):
        if ".git" in file.parts or file.name == "404.html":
            continue
        rel = file.relative_to(ROOT).as_posix().removesuffix("index.html")
        pages[BASE + rel] = Page(file)
    assert len(urls) == len(set(urls)) and set(urls) == set(pages), "Sitemap mismatch"
    assert all(url.startswith(BASE) for url in urls)
    assert len({p.title for p in pages.values()}) == len(pages)
    assert len({p.meta["description"] for p in pages.values()}) == len(pages)
    assert "Sitemap: " + BASE + "sitemap.xml" in (ROOT / "robots.txt").read_text()
    error = Page(ROOT / "404.html")
    assert error.meta["robots"] == "noindex" and not error.canonical
    edges = {url: set() for url in pages}
    types = Counter()
    local_count = 0
    for url, page in [*pages.items(), (BASE + "arbitrary/deep/missing/", error)]:
        assert page.lang == "en" and page.headings.count(1) == 1, url
        assert page.headings[0] == 1 and all(b <= a+1 for a, b in zip(page.headings, page.headings[1:])), url
        assert len(set(page.ids)) == len(page.ids), url
        if page is not error:
            assert page.canonical == [url] and page.meta["og:url"] == url, url
            assert "noindex" not in page.meta.get("robots","").lower()
            for key in ["description", "og:type", "og:title", "og:description", "og:image", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]:
                assert page.meta.get(key), (url, key)
            assert page.meta["og:image"] == page.meta["twitter:image"] == BASE+"assets/social.png"
            assert (ROOT / "assets/social.png").is_file()
            schema = {node["@type"]: node for node in page.graph}
            types.update(schema.keys())
            assert schema["Organization"]["@id"] == BASE+"#organization"
            if url == BASE:
                assert schema["WebSite"]["url"] == BASE
                assert page.meta.get("google-site-verification", "") == CONFIG.get("googleSiteVerification", "")
            else:
                crumbs = schema["BreadcrumbList"]["itemListElement"]
                assert crumbs[0]["item"] == BASE and crumbs[-1]["item"] == url
                assert all(c["position"] == i and c["item"] in pages and c["name"] for i,c in enumerate(crumbs,1))
            if url.startswith(BASE+"services/") and url != BASE+"services/":
                assert schema["Service"]["url"] == url and schema["Service"]["provider"]["@id"] == BASE+"#organization"
            if url.startswith(BASE+"insights/") and url != BASE+"insights/":
                assert schema["Article"]["mainEntityOfPage"] == url and schema["Article"]["headline"]
        for tag, target in page.links:
            assert target and not target.startswith(("http:", "javascript:")), (url, target)
            full = urlsplit(urljoin(url, target))
            if full.netloc != urlsplit(BASE).netloc or full.scheme == "mailto":
                continue
            dest = full._replace(fragment="").geturl()
            assert dest.startswith(BASE), (url,target)
            local_count += 1
            if dest in pages:
                if full.fragment:
                    assert full.fragment in pages[dest].ids, (url, target)
                if url in edges and tag == "a":
                    edges[url].add(dest)
            elif page is error and dest == url and full.fragment in page.ids:
                continue
            else:
                assert (ROOT / dest.removeprefix(BASE)).is_file(), (url, target)
    reached = set()
    queue = [BASE]
    while queue:
        current = queue.pop()
        if current not in reached:
            reached.add(current)
            queue.extend(edges[current] - reached)
    assert reached == set(pages), "Orphan pages: "+str(set(pages) - reached)
    print(f"{len(pages)} indexable pages, {local_count} internal references, all routes reachable.")
    print("JSON-LD nodes:", dict(types))


if __name__ == "__main__":
    check()
