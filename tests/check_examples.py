#!/usr/bin/env python3
"""data-hajimu-exampleで明示されたコードを実際のはじむで確認する。

信頼できるリポジトリのソースのみを、個別の新規一時フォルダーで実行する。
ネット・ネイティブパッケージが必要な非実行例はマークしない。
"""
from __future__ import annotations

import argparse
from html.parser import HTMLParser
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import tempfile

from check_site import ROOT, public_pages


class Examples(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.examples = []
        self.current = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "pre" and "data-hajimu-example" in attributes:
            self.current = {"attributes": attributes, "code": []}

    def handle_endtag(self, tag):
        if tag == "pre" and self.current is not None:
            self.examples.append(self.current)
            self.current = None

    def handle_data(self, data):
        if self.current is not None:
            self.current["code"].append(data)


def plain(s):
    # 端末のANSI色は、HTMLの説明出力に含まれない。
    return re.sub(r"\x1b\[[0-9;]*[A-Za-z]", "", s).replace("\r\n","\n").strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--hajimu-bin", type=Path, default=os.environ.get("HAJIMU_BIN"))
    parser.add_argument("--page", action="append", help="例: pages/guide.html")
    parser.add_argument("--expected-version", choices=("1.6.0","1.7.0"), default="1.6.0", help="検証する公式版（既定: 1.6.0）")
    args = parser.parse_args()
    if not args.hajimu_bin:
        parser.error(f"信頼できるはじむ v{args.expected_version} の実行ファイルを指定してください")
    binary = args.hajimu_bin.resolve()
    version = subprocess.run([str(binary),"--version"],capture_output=True,text=True,timeout=10)
    if version.returncode != 0 or not version.stdout.splitlines() or not version.stdout.splitlines()[0].endswith("v"+args.expected_version):
        parser.error(f"v{args.expected_version}を使用してください: {version.stdout.strip()}")
    print("Runtime:",version.stdout.strip())

    results = []
    for source in public_pages(args.root):
        relative = source.relative_to(args.root).as_posix()
        if args.page and relative not in args.page:
            continue
        examples = Examples(source.read_text(encoding="utf-8")).examples
        names = set()
        for example in examples:
            attr = example["attributes"]
            name = attr["data-hajimu-example"]
            if name in names:
                results.append((relative,name,False,"識別名が重複"))
                continue
            names.add(name)
            code = "".join(example["code"])
            if "data-example-output" not in attr:
                results.append((relative,name,False,"期待出力が未指定"))
                continue
            with tempfile.TemporaryDirectory(prefix="はじむ docs 試験 ") as t:
                work = Path(t)
                path = work / "example.jp"
                path.write_text(code+"\n",encoding="utf-8")
                env = dict(os.environ, NO_COLOR="1", TERM="dumb")
                try:
                    proc = subprocess.run(
                        [str(binary),str(path),*shlex.split(attr.get("data-example-args",""))],
                        input=attr.get("data-example-stdin",""), cwd=work, env=env,
                        capture_output=True,text=True,errors="replace",timeout=15,
                    )
                    expected = plain(attr["data-example-output"].replace("{RUNTIME_VERSION}", args.expected_version))
                    actual = plain(proc.stdout)
                    diagnostic = attr.get("data-example-diagnostic","false")=="true"
                    ok = proc.returncode == 0 and actual == expected
                    if diagnostic:
                        ok = ok and bool(proc.stderr.strip())
                    else:
                        ok = ok and not proc.stderr.strip()
                    message = f"expected={expected!r} actual={actual!r} exit={proc.returncode} stderr={plain(proc.stderr)!r}"
                except subprocess.TimeoutExpired:
                    ok=False
                    message="時間切れ"
            results.append((relative,name,ok,message))
    for page,name,ok,message in results:
        print(("PASS" if ok else "FAIL")+f" {page}: {name}"+(" "+message if not ok else ""))
    failures=sum(not r[2] for r in results)
    print(f"{len(results)-failures}/{len(results)} marked samples passed")
    return 1 if failures or not results else 0


if __name__ == "__main__":
    sys.exit(main())
