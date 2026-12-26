#!/usr/bin/env python3
"""外部リンク公開前チェック（明示実行時のみネットアクセス）。"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlsplit, urlunsplit, urldefrag
from urllib.request import Request, urlopen

from check_site import BASE_URL, LEGACY, ROOT, collect


def request_status(url):
    parsed = urlsplit(url)
    url = urlunsplit((parsed.scheme, parsed.netloc,
                      quote(parsed.path, safe="/%:@!$&'()*+,;=-._~"),
                      quote(parsed.query, safe="%:@!$&'()*+,;=/?-._~"), ""))
    headers = {"User-Agent": "Hajimu-docs-link-review/1.0"}
    try:
        with urlopen(Request(url, method="HEAD", headers=headers), timeout=15) as response:
            return response.status, response.geturl()
    except HTTPError as error:
        # HEADを提供していないサーバーや、404を確実に確認したい場合だけGET。
        if error.code not in (403, 404, 405):
            return error.code, str(error)
    except (URLError, OSError, ValueError) as error:
        return None, str(error)
    try:
        with urlopen(Request(url, headers=headers), timeout=15) as response:
            return response.status, response.geturl()
    except HTTPError as error:
        return error.code, str(error)
    except (URLError, OSError, ValueError) as error:
        return None, str(error)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--json", type=Path)
    args = parser.parse_args()
    references = {}
    for route, doc in collect(args.root).items():
        for href in doc.hrefs:
            u = urlsplit(href)
            if u.scheme in {"http", "https"} and u.netloc != BASE_URL.netloc:
                references.setdefault(urldefrag(href)[0], set()).add(route)
    old = {urldefrag(u)[0] for u in LEGACY["external_links"]}
    results = []
    with ThreadPoolExecutor(max_workers=5) as pool:
        for url, (status, detail) in zip(references, pool.map(request_status, references)):
            result = {
                "url": url, "status": status, "detail": detail,
                "legacy": url in old, "pages": sorted(references[url]),
            }
            results.append(result)
            label = "legacy" if result["legacy"] else "new"
            if status and 200 <= status < 400:
                outcome = "PASS"
            elif status in {404, 410}:
                outcome = "MISSING"
            else:
                outcome = "UNVERIFIED"
            print(f"{outcome:10} {status!s:4} {label:6} {url}")
    if args.json:
        args.json.write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
    failed = sum(r["status"] in {404, 410} for r in results)
    unknown = sum(not r["status"] or r["status"] >= 400 and r["status"] not in {404, 410} for r in results)
    print(f"{len(results)} external URLs: {failed} absent, {unknown} unverified")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
