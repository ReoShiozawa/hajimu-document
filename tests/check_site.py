#!/usr/bin/env python3
"""配信するHTML、旧URL・アンカー、サイトマップ、リンクと基本SEOを検査する。

Python標準ライブラリのみ。ネットワークには接続しない。
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import argparse
import json
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://reoshiozawa.github.io/hajimu-document/"
BASE_URL = urlsplit(BASE)
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
LEGACY = json.loads((ROOT / "tests/legacy-routes.json").read_text(encoding="utf-8"))


def public_pages(root):
    """GitHub Pagesのroot配下に公開する実ページのみを列挙する。"""
    return [root / "index.html", *sorted((root / "pages").rglob("*.html"))]


def canonical(relative):
    return BASE if relative == "index.html" else urljoin(BASE, relative)


class Document(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.hrefs = []
        self.resources = []
        self.meta = {}
        self.canonicals = []
        self.language = ""
        self.counts = Counter()
        self.findings = []
        self._title = []
        self._in_title = False
        self.feed(html)

    @property
    def title(self):
        return " ".join("".join(self._title).split())

    def handle_starttag(self, tag, attrs):
        self.counts[tag] += 1
        a = dict(attrs)
        if a.get("id"):
            self.ids.append(a["id"])
        if tag == "html":
            self.language = a.get("lang", "")
        elif tag == "title":
            self._in_title = True
        elif tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta.setdefault(key.lower(), []).append(a.get("content", ""))
        elif tag == "link" and "canonical" in a.get("rel", "").split():
            self.canonicals.append(a.get("href", ""))
        elif tag == "img" and "alt" not in a:
            self.findings.append("画像にalt属性がありません")
        if tag == "a" and "href" in a:
            href = a["href"] or ""
            self.hrefs.append(href)
            if href == "#":
                self.findings.append("未接続のダミーリンク href='#'")
            if a.get("target") == "_blank" and not (
                {"noopener", "noreferrer"} & set(a.get("rel", "").split())
            ):
                self.findings.append(f"target=_blank に rel=noopener がありません: {href}")
        if tag in {"script", "img", "iframe", "source", "audio", "video"} and a.get("src"):
            self.resources.append((tag, a["src"]))
        if tag == "link" and a.get("href") and not {"canonical", "alternate"} & set(a.get("rel", "").split()):
            self.resources.append((tag, a["href"]))
        for key, value in attrs:
            if key.startswith("on"):
                self.findings.append(f"インラインイベント: {tag}.{key}")
            if value and key in {"href", "src", "action", "formaction"}:
                if urlsplit(value.strip()).scheme.lower() == "javascript":
                    self.findings.append(f"javascript: URL: {tag}.{key}")

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self._title.append(data)


def collect(root):
    files = public_pages(root)
    if (root / "404.html").is_file():
        files.append(root / "404.html")
    return {
        f.relative_to(root).as_posix(): Document(f.read_text(encoding="utf-8"))
        for f in files
    }


def resolve(relative, href):
    """GitHub Pagesのサブパス配信を基準に、相対URLを安全に解決する。"""
    ref = canonical(relative)
    p = urlsplit(urljoin(ref, href))
    if p.scheme not in ("http", "https"):
        return None, None
    if p.netloc.lower() != BASE_URL.netloc:
        return None, None
    if not p.path.startswith(BASE_URL.path):
        # 同じ所有者の別プロジェクトは外部リンクとして扱う。
        return None, None
    name = unquote(p.path[len(BASE_URL.path):])
    if not name or name.endswith("/"):
        name += "index.html"
    return name, unquote(p.fragment)


def expected_sitemap(root):
    return sorted(canonical(f.relative_to(root).as_posix()) for f in public_pages(root))


def write_sitemap(root):
    """日付・順位を捏造せず、現行ページだけのサイトマップを再生成する。"""
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        f'<urlset xmlns="{NS}">',
        *[f"  <url><loc>{u}</loc></url>" for u in expected_sitemap(root)],
        "</urlset>",
    ]
    (root / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")


def verify(root):
    docs = collect(root)
    errors = []
    counts = Counter()

    def require(ok, source, message):
        if not ok:
            errors.append(f"{source}: {message}")

    # 旧URLと、ブラウザで直接参照できるIDを守る。
    for route, ids in LEGACY["routes"].items():
        require(route in docs, route, "既存ページが削除されました")
        if route in docs:
            for anchor in ids:
                require(anchor in docs[route].ids, route, f"旧アンカー #{anchor} が消失")
                counts["legacy_ids"] += 1

    titles = Counter()
    descriptions = Counter()
    for name, doc in docs.items():
        require(doc.language in {"ja", "ja-JP", "en"}, name, "html lang が未指定または不正")
        require(doc.counts["title"] == 1 and bool(doc.title), name, "titleは1個必要です")
        require(doc.counts["h1"] == 1, name, f"h1は1個必要です（{doc.counts['h1']}個）")
        require(doc.counts["main"] == 1, name, "mainランドマークは1個必要です")
        require(bool(doc.meta.get("viewport")), name, "viewport metaがありません")
        require(not (d := [k for k, n in Counter(doc.ids).items() if n > 1]), name, f"重複ID: {d}")
        for finding in doc.findings:
            require(False, name, finding)
        if name == "404.html":
            require(any("noindex" in v.lower() for v in doc.meta.get("robots", [])), name, "404にはnoindexが必要")
        else:
            require(doc.canonicals == [canonical(name)], name, f"canonicalは {canonical(name)}")
            desc = doc.meta.get("description", [])
            require(len(desc) == 1 and bool(desc[0].strip()), name, "description metaは1個必要")
            require(not any("noindex" in v.lower() for v in doc.meta.get("robots", [])), name, "公開ページにnoindex")
            for key in ("og:title", "og:description", "og:url"):
                vals = doc.meta.get(key, [])
                require(len(vals) == 1 and bool(vals[0].strip()), name, f"{key} がありません")
            if doc.meta.get("og:url"):
                require(doc.meta["og:url"] == [canonical(name)], name, "og:urlとcanonicalが一致しません")
            titles[doc.title] += 1
            descriptions[desc[0] if desc else ""] += 1

        for href in doc.hrefs:
            counts["links"] += 1
            if href.startswith("/") and not href.startswith("//"):
                require(href.startswith(BASE_URL.path), name, f"Pagesのサブパスを失うルート相対リンク: {href}")
            target, fragment = resolve(name, href)
            if target is None:
                # 公開サイトから同じ旧カスタムドメインへ送らない。
                require(not urlsplit(href).hostname == "nihongo-lang.jp", name, f"未解決の旧ドメイン: {href}")
                continue
            target_path = root / target
            require(target_path.is_file(), name, f"リンク先が存在しません: {href}")
            if fragment and target in docs:
                require(fragment in docs[target].ids, name, f"アンカーが存在しません: {href}")
        for tag, href in doc.resources:
            counts["resources"] += 1
            target, _ = resolve(name, href)
            if target is not None:
                require((root / target).is_file(), name, f"ローカルリソースがありません: {href}")
            elif urlsplit(href).scheme != "data":
                # JS／CSSなどの読み込みには外部リソースを必要としない。
                require(False, name, f"外部リソースへの実行時依存: {tag} {href}")

    for title, count in titles.items():
        require(count == 1, "SEO", f"重複title: {title}")
    for description, count in descriptions.items():
        require(count == 1, "SEO", f"重複description: {description[:70]}")

    require("404.html" in docs, "404.html", "独自エラーページがありません")
    try:
        sitemap = ET.parse(root / "sitemap.xml").getroot()
        urls = [x.text for x in sitemap.findall(f"{{{NS}}}url/{{{NS}}}loc")]
        require(sorted(urls) == expected_sitemap(root), "sitemap.xml", "公開ページとURL集合が一致しません")
    except (OSError, ET.ParseError, TypeError) as error:
        require(False, "sitemap.xml", str(error))
    robots = (root / "robots.txt").read_text(encoding="utf-8")
    require(f"Sitemap: {BASE}sitemap.xml" in robots, "robots.txt", "Sitemap URLが誤っています")
    require("Disallow: /\n" not in robots, "robots.txt", "全ページのクローラを拒否しています")
    if errors:
        print("\n".join(f"FAIL {s}" for s in errors), file=sys.stderr)
        print(f"{len(errors)} detected issues", file=sys.stderr)
        return 1
    print(f"PASS {len(docs)} pages / {counts['legacy_ids']} legacy IDs / {counts['links']} links / {counts['resources']} local resources / SEO and sitemap")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--write-sitemap", action="store_true")
    args = parser.parse_args()
    if args.write_sitemap:
        write_sitemap(args.root)
        return 0
    return verify(args.root)


if __name__ == "__main__":
    sys.exit(main())
