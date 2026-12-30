#!/usr/bin/env python3
"""Chromiumで公開パス・画面幅・言語・キーボード操作を検査する。"""
from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import shutil
import sys
import threading
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

from check_site import BASE_URL, LEGACY, ROOT, public_pages

PREFIX = BASE_URL.path


class PreviewHandler(SimpleHTTPRequestHandler):
    """GitHub Pagesと同じ /hajimu-document/ およびrootで配信する。"""

    def log_message(self, *_args):
        pass

    def translate_path(self, path):
        if path.startswith(PREFIX):
            path = "/" + path[len(PREFIX):]
        return super().translate_path(path)

    def send_error(self, code, message=None, explain=None):
        if code == 404 and (error_page := Path(self.directory) / "404.html").is_file():
            body = error_page.read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
        else:
            super().send_error(code, message, explain)


METRICS = """
() => {
    const vis = el => !!el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    const main = document.querySelector('main');
    const navigation = performance.getEntriesByType('navigation')[0];
    const overflows = [];
    for (const item of document.querySelectorAll('pre,table')) {
        if (!vis(item)) continue;
        const bounds=item.getBoundingClientRect();
        if (item.scrollWidth <= item.clientWidth + 2 && bounds.right <= innerWidth+2 && bounds.left >= -2) continue;
        let owner = item;
        while (owner && owner !== document.body) {
            const style = getComputedStyle(owner);
            if (['auto','scroll'].includes(style.overflowX) && owner.scrollWidth > owner.clientWidth) break;
            owner = owner.parentElement;
        }
        if (!owner || owner === document.body) overflows.push(item.tagName + ':' + item.textContent.slice(0,40));
    }
    const unnamed = [...document.querySelectorAll('button')].filter(vis).filter(el => {
        return !el.textContent.trim() && !el.getAttribute('aria-label') &&
               !el.getAttribute('aria-labelledby') && !el.title;
    }).map(el => el.outerHTML.slice(0,150));
    const wrongSelector=document.documentElement.lang==='en' ? '.i18n-ja:not(.i18n-unpaired),.i18n-ja-inline:not(.i18n-unpaired)' : '.i18n-en:not(.i18n-unpaired),.i18n-en-inline:not(.i18n-unpaired)';
    const wrongLang=[...document.querySelectorAll(wrongSelector)].filter(el=>!el.classList.contains("i18n-unpaired")).filter(vis).filter(el=>el.innerText.trim()).slice(0,6).map(el=>el.innerText.slice(0,100));
    const badToc=[];
    for(const a of document.querySelectorAll('.docs-toc a[href^="#"],.mobile-toc[open] a[href^="#"]')){
        if(!vis(a))continue;
        const target=document.getElementById(decodeURIComponent(a.hash.slice(1)));
        if(!target)continue;
        const heading=target.matches('h1,h2,h3,h4,h5,h6') ? target : target.querySelector('h1,h2,h3,h4,h5,h6');
        if(!heading)continue;
        const visibleTitle=heading.innerText.trim();
        const label=a.innerText.trim();
        for(const hidden of heading.querySelectorAll(wrongSelector)){
            const text=hidden.textContent.trim();
            if(text.length>2 && !visibleTitle.includes(text) && label.includes(text))badToc.push({label,text});
        }
    }
    const h1=document.querySelector('h1');
    const badBreadcrumb=[];
    if(h1)for(const hidden of h1.querySelectorAll(wrongSelector)){
        const word=hidden.textContent.trim(); if(word.length<3||h1.innerText.includes(word))continue;
        for(const bread of document.querySelectorAll('.breadcrumb,.breadcrumbs,.docs-breadcrumb,.docs-breadcrumbs')){
            if(vis(bread)&&bread.innerText.includes(word))badBreadcrumb.push({word,breadcrumb:bread.innerText});
        }
    }
    const manual=[...document.querySelectorAll('.sidebar a[href^="#"],.toc a[href^="#"]')].filter(vis).map(a=>a.hash);
    const generated=[...document.querySelectorAll('.docs-toc a[href^="#"],.mobile-toc[open] a[href^="#"]')].filter(vis).map(a=>a.hash);
    const duplicateToc=manual.filter(h=>generated.includes(h));
    const visibleNav=[...document.querySelectorAll("header nav a")].filter(vis).length;
    return {
        viewport: innerWidth, scroll: document.documentElement.scrollWidth,
        body: document.body.scrollWidth, lang: document.documentElement.lang,
        mainVisible: !!main && vis(main) && main.textContent.trim().length > 80,
        mainOpacity: main ? getComputedStyle(main).opacity : null,
        bodyOpacity: getComputedStyle(document.body).opacity,
        headings: document.querySelectorAll('h1').length,
        unnamed, overflows, visibleNav, wrongLang,badToc,badBreadcrumb,duplicateToc, h1Text:h1?.innerText, title: document.title,
        navigationBytes: navigation?.transferSize ?? 0,
        resourceBytes: performance.getEntriesByType('resource').reduce((n,x)=>n+x.transferSize,0),
        duration: navigation?.loadEventEnd ?? 0,
        lcp: window.__docLcp || 0,
        cls: window.__docCls || 0,
    };
}
"""

INIT_METRICS = """
window.__docCls = 0; window.__docLcp = 0;
try {
    new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__docCls += entry.value;
    }).observe({type:'layout-shift', buffered:true});
    new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.__docLcp = entry.startTime;
    }).observe({type:'largest-contentful-paint', buffered:true});
} catch (_) {}
"""


def assert_accessibility(violations):
    assert not violations, json.dumps(violations,ensure_ascii=False)


class Audit:
    def __init__(self, browser, base, screenshots=None, axe=None):
        self.browser = browser
        self.base = base
        self.host = urlsplit(base).netloc
        self.screenshots = screenshots
        self.axe = axe
        self.errors = []
        self.passed = 0
        self.metrics = []

    def context(self, width, *, no_js=False, dark=False, touch=False, storage_broken=False):
        context = self.browser.new_context(
            viewport={"width": width, "height": 900},
            java_script_enabled=not no_js,
            color_scheme="dark" if dark else "light",
            reduced_motion="reduce",
            has_touch=touch,
            permissions=["clipboard-read", "clipboard-write"],
        )
        violations = []
        if not no_js:
            context.add_init_script(INIT_METRICS)
        if storage_broken:
            context.add_init_script("""
              Object.defineProperty(window, 'localStorage', {
                  get: function() { throw new DOMException('blocked', 'SecurityError'); }
              });
            """)
        def network(route):
            # ドキュメントの表示・検索は外部サービスへ依存させない。
            url = urlsplit(route.request.url)
            if url.scheme in {"http", "https"} and url.netloc != self.host:
                violations.append("外部リクエスト: " + route.request.url)
                route.abort()
            else:
                route.continue_()
        context.route("**/*", network)
        return context, violations

    def go(self, page, route, *, expected=200):
        response = page.goto(self.base + route, wait_until="load", timeout=15000)
        assert response and response.status == expected, f"HTTP {response.status if response else None} : {route}"
        page.wait_for_timeout(160)
        return response

    def check(self, name, test):
        try:
            test()
        except Exception as exc:
            self.errors.append(f"{name}: {exc}")
            print(f"FAIL {name}: {exc}", file=sys.stderr)
        else:
            self.passed += 1
            print(f"PASS {name}")

    def smoke_mode(self, routes, *, width, lang="ja", dark=False, no_js=False, label=None):
        context, violations = self.context(width, no_js=no_js, dark=dark, touch=width <= 390)
        page = context.new_page()
        errors = []
        failed_resources = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: failed_resources.append(f"{r.status} {r.url}") if r.status >= 400 and not r.url.endswith("/favicon.ico") else None)
        try:
            if lang != "ja" and not no_js:
                self.go(page, "")
                page.locator("#lang-toggle").click()
                page.wait_for_function("document.documentElement.lang==='en'")
            for route in routes:
                name = label or f"{width}px {lang} {'dark' if dark else 'light'} {'no-js' if no_js else 'js'}"
                def test():
                    violations.clear()
                    errors.clear()
                    failed_resources.clear()
                    self.go(page, route)
                    m = page.evaluate(METRICS)
                    assert m["viewport"] == width, f"viewport {m['viewport']} != {width}"
                    assert m["scroll"] <= width + 2 and m["body"] <= width + 2, f"ページ全体横はみ出し {m['scroll']}/{m['body']}px"
                    assert m["mainVisible"] and m["mainOpacity"] != "0" and m["bodyOpacity"] != "0", "本文が非表示"
                    assert m["headings"] == 1, f"h1 {m['headings']}個"
                    assert m["lang"] == lang, f"lang={m['lang']} (expected {lang})"
                    assert not m["wrongLang"], f"選択言語以外の文が可視: {m['wrongLang']}"
                    assert not m["badToc"] and not m["badBreadcrumb"], f"TOC/パンくずに他言語が混在: {m['badToc']} {m['badBreadcrumb']}"
                    assert len(m["duplicateToc"]) < 3, f"新旧TOCが二重表示: {m['duplicateToc']}"
                    assert not m["overflows"], f"コード/表横はみ出し: {m['overflows']}"
                    if no_js:
                        assert m["visibleNav"] >= 4, "JS無効時に主要ナビゲーションが使えない"
                    if not no_js:
                        assert not m["unnamed"], f"名前のない操作ボタン: {m['unnamed']}"
                    assert not errors and not failed_resources and not violations, f"例外={errors} HTTP={failed_resources} 外部通信={violations}"
                    self.metrics.append({"route": route or "/", "mode": name, **m})
                    if not no_js:
                        assert m["navigationBytes"]+m["resourceBytes"] <= 2_000_000, "初期ページ読み込みが2 MBを超えます"
                        assert m["cls"] <= .15, f"意図しないレイアウト移動 CLS={m['cls']:.3f}"
                    if self.axe and not no_js and lang=="ja" and width in {1440,390} and not label:
                        page.add_script_tag(path=str(self.axe))
                        result = page.evaluate("""async () => {
                            const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
                            return r.violations.map(v=>({id:v.id,impact:v.impact,
                                nodes:v.nodes.slice(0,4).map(n=>({target:n.target,summary:n.failureSummary}))}));
                        }""")
                        self.check(f"axe WCAG / {width}px / {'dark' if dark else 'light'} / {route or '/'}",
                                   lambda: assert_accessibility(result))

                    if self.screenshots and route in {"", "pages/reference.html", "pages/packages.html"} and lang=="ja" and not no_js and not dark and width in {390,1440}:
                        slug = route.replace("/", "-").replace(".html", "") or "home"
                        page.screenshot(path=str(self.screenshots/f"{slug}-{width}.png"), full_page=False)
                self.check(f"{name} / {route or '/'}", test)
        finally:
            context.close()

    def deep_links(self):
        context, violations = self.context(390, touch=True)
        page = context.new_page()
        try:
            # UI用IDは静的検査で守る。公開文章のアンカーは実ブラウザで位置を検証。
            ignored = {"lang-toggle","scrollTop","scroll-top","page-content"}
            for route, ids in LEGACY["routes"].items():
                for anchor in set(ids) - ignored:
                    def test():
                        page.goto("about:blank")
                        self.go(page, f"{route}#{anchor}")
                        target = page.locator(f"[id='{anchor}']")
                        assert target.count() == 1
                        metrics = target.evaluate("""el => ({top:el.getBoundingClientRect().top, bottom:el.getBoundingClientRect().bottom,
                            header:(document.querySelector('header')?.getBoundingClientRect().bottom || 0), y:scrollY, visible:!!el.getClientRects().length})""")
                        assert metrics["visible"], f"アンカー非表示 {metrics}"
                        assert metrics["top"] < 900 and metrics["bottom"] >= 0, f"画面外のアンカー {metrics}"
                        # 固定ヘッダーの下で見出しが読めるように、アンカーの上端を確保する。
                        assert metrics["top"] >= max(0,metrics["header"])-3, f"ヘッダーが内容に被る {metrics}"
                    self.check(f"legacy deep link {route}#{anchor}", test)
        finally:
            context.close()

    def keyboard_and_controls(self):
        # セレクタは実際の共通UIと同じDOM契約に限定する。
        context, violations = self.context(1440)
        page = context.new_page()
        try:
            self.go(page, "")
            def skip():
                page.keyboard.press("Tab")
                focused = page.evaluate("document.activeElement?.outerHTML")
                assert focused and re.search(r'href="#(?:main-content|content|page-content)"',focused), f"最初のTabがskip linkではない: {focused}"
                page.keyboard.press("Enter")
                assert page.evaluate("""() => location.hash==='#main-content'||location.hash==='#content'||location.hash==='#page-content'||document.activeElement?.tagName==='MAIN'""")
            self.check("keyboard skip link", skip)
            def lang():
                self.go(page, "")
                page.locator("#lang-toggle").click()
                assert page.locator("html").get_attribute("lang") == "en"
                self.go(page, "pages/guide.html")
                assert page.locator("html").get_attribute("lang") == "en"
                page.locator("#lang-toggle").click()
                assert page.locator("html").get_attribute("lang") == "ja"
            self.check("language toggle and persistence", lang)
            def theme():
                self.go(page, "")
                button = page.locator("#theme-toggle, .theme-button, [data-theme-toggle]").first
                assert button.count()==1
                before = page.evaluate("getComputedStyle(document.body).backgroundColor")
                button.click()
                page.wait_for_timeout(100)
                after = page.evaluate("getComputedStyle(document.body).backgroundColor")
                # 3状態（auto -> light -> dark）なら2回目で画面色が変わる。
                if before == after:
                    button.click()
                    page.wait_for_timeout(100)
                    after = page.evaluate("getComputedStyle(document.body).backgroundColor")
                assert after != before, f"テーマ切替で背景色が変化しない {before}"
                self.go(page, "pages/reference.html")
                assert page.evaluate("getComputedStyle(document.body).backgroundColor") == after, "テーマがページ間で維持されない"
            self.check("theme toggle and persistence", theme)
            def copy():
                self.go(page, "pages/guide.html")
                button = page.locator(".copy-button, .code-copy, [data-copy-code], [data-copy]").first
                assert button.count() == 1, "コピー操作が見つかりません"
                # コピーの対象はボタン直近のコードブロック。
                expected = button.evaluate("""b => {
                    let el=b; while(el && !el.querySelector('pre')) el=el.parentElement;
                    const pre=el?.querySelector('pre'); return (pre?.querySelector('code')||pre)?.textContent || '';
                }""")
                assert expected.strip()
                button.click()
                actual = page.evaluate("navigator.clipboard.readText()")
                assert actual.strip() == expected.strip(), "コピー内容がコードと不一致"
            self.check("code clipboard", copy)
            def search():
                self.go(page, "")
                button = page.locator(".search-open, #search-open, [data-search-open]").first
                assert button.count()==1, "検索を開くボタンがありません"
                button.click()
                dialog=page.locator("dialog[open], [role='dialog']:visible").first
                assert dialog.is_visible(), "検索ダイアログが開かない"
                field=dialog.locator("input[type='search'], input[type='text'], input:not([type])").first
                assert field.is_visible()
                assert field.evaluate("e=>document.activeElement===e"),"検索欄にフォーカスされない"
                if self.axe:
                    page.add_script_tag(path=str(self.axe))
                    result=page.evaluate("""async () => {
                        const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
                        return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,3).map(n=>({target:n.target,summary:n.failureSummary}))}));
                    }""")
                    assert_accessibility(result)

                for query in ["インストール","hajimu_ml"]:
                    field.fill(query)
                    result=dialog.locator(".search-result, .search-results a").first
                    result.wait_for(state="visible",timeout=4000)
                    assert result.get_attribute("href"), f"{query} の検索結果にリンクがない"
                    page.keyboard.press("ArrowDown")
                    assert result.evaluate("e=>document.activeElement===e"), "検索結果に矢印で移動できない"
                    page.keyboard.press("ArrowUp")
                    assert field.evaluate("e=>document.activeElement===e"), "検索欄に矢印で戻れない"
                field.fill("検索結果なしzzzzzz_20261226")
                page.wait_for_timeout(220)
                assert not dialog.locator(".search-result, .search-results a").count(), "存在しない語が結果として残る"
                field.fill("<img src=x onerror=alert('xss')>")
                assert dialog.locator("img[src='x']").count()==0, "検索入力がHTMLとして解釈された"
                page.keyboard.press("Escape")
                assert not dialog.is_visible(), "Escで検索が閉じない"
                assert button.evaluate("e=>document.activeElement===e"), "検索を閉じてもフォーカスが戻らない"
                # ショートカットで開き、結果リンクから実際の文書へ移動する。
                page.keyboard.press("Meta+k" if sys.platform=="darwin" else "Control+k")
                dialog.wait_for(state="visible",timeout=2000)
                field.fill("インストール")
                result=dialog.locator(".search-result, .search-results a").first
                result.wait_for(state="visible",timeout=4000)
                result.click()
                page.wait_for_timeout(220)
                assert "pages/" in page.url or "#" in page.url, "検索リンクで文書へ移動しない"
            self.check("search keyboard, multilingual queries, empty result and escaping",search)
            def hero_tabs():
                self.go(page,"")
                first=page.locator("#tab-ja")
                second=page.locator("#tab-en")
                first.focus()
                page.keyboard.press("ArrowRight")
                assert second.get_attribute("aria-selected")=="true"
                assert page.locator("#code-en").is_visible()
                assert not page.locator("#code-ja").is_visible()
                page.keyboard.press("ArrowLeft")
                assert first.get_attribute("aria-selected")=="true"
            self.check("hero code tabs keyboard",hero_tabs)
        finally:
            context.close()

    def mobile_and_missing(self):
        context, violations = self.context(390, touch=True)
        page = context.new_page()
        try:
            def nav():
                self.go(page, "")
                toggle=page.locator(".hamburger").first
                assert toggle.is_visible(), "モバイルメニュー不明"
                toggle.click()
                assert toggle.get_attribute("aria-expanded") == "true"
                link = page.locator("header nav a[href*='guide.html']").first
                assert link.is_visible()
                link.click()
                page.wait_for_url("**/pages/guide.html")
                assert page.locator(".hamburger").first.get_attribute("aria-expanded") != "true"
            self.check("mobile navigation / active close", nav)
            def nav_escape():
                self.go(page,"")
                toggle=page.locator(".hamburger").first
                toggle.click()
                page.keyboard.press("Escape")
                assert toggle.get_attribute("aria-expanded")=="false"
                assert toggle.evaluate("e=>document.activeElement===e")
            self.check("mobile nav Escape and focus",nav_escape)
            def toc():
                self.go(page,"pages/guide.html")
                toc=page.locator(".mobile-toc")
                assert toc.is_visible()
                toc.locator("summary").click()
                assert toc.evaluate("e=>e.open")
                link=toc.locator("a[href^='#']").first
                fragment=link.get_attribute("href")
                assert fragment and link.is_visible()
                link.click()
                assert not toc.evaluate("e=>e.open")
                target=page.locator(f"[id='{fragment[1:]}']")
                assert target.count()==1
            self.check("mobile table of contents",toc)
            def missing():
                self.go(page, "unknown/nested/test-no-page.html", expected=404)
                assert page.locator("main h1").inner_text() == "ページが見つかりません"
                assert page.locator("meta[name='robots']").get_attribute("content").startswith("noindex")
                page.locator("main a").first.click()
                page.wait_for_url("**/hajimu-document/")
                assert page.locator("main h1").count()==1
            self.check("nested 404 recovery", missing)
        finally:
            context.close()

    def package_catalog(self):
        context, violations = self.context(390, touch=True)
        page=context.new_page()
        try:
            def filters():
                self.go(page,"pages/packages.html")
                entries=page.locator("article.package-entry[data-package]")
                assert entries.count()==41, f"registry記事数{entries.count()}"
                ids=entries.evaluate_all("els=>els.map(el=>[el.id,el.dataset.package])")
                assert len({item[0] for item in ids})==41 and all(id==pkg for id,pkg in ids)
                query=page.locator("#package-query")
                category=page.locator("#package-category")
                count=page.locator("#package-count")
                empty=page.locator("#package-empty")
                assert query.is_visible() and category.is_visible()
                query.fill("hajimu_chemistry")
                assert page.locator("#hajimu_chemistry").is_visible()
                query.fill("hajimu_ml")
                assert page.locator("#hajimu_ml").is_visible()
                visible=page.locator("article.package-entry[data-package]:visible")
                assert 0<visible.count()<41
                query.fill("not-found-zzzzzzz")
                assert visible.count()==0 and empty.is_visible()
                page.locator("#package-clear").click()
                assert visible.count()==41 and not empty.is_visible()
                assert query.evaluate("e=>document.activeElement===e")
                category.select_option("desktop")
                assert visible.count()>0 and visible.count()<41
                assert visible.evaluate_all("els=>els.every(e=>e.dataset.category==='desktop')")
                assert count.inner_text().strip()
                # フィルタで隠した項目への深いリンクを開くと内容が復帰し、該当箇所が画面に入る。
                page.evaluate("location.hash='hajimu_ml'")
                target=page.locator("#hajimu_ml")
                target.wait_for(state="visible")
                page.wait_for_timeout(140)
                assert visible.count()==41
                bounds=target.evaluate("el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,viewport:innerHeight})")
                assert bounds["top"]<=bounds["viewport"] and bounds["bottom"]>0,f"隠れたアンカー復帰後にスクロール不能 {bounds}"
                page.locator("#lang-toggle").click()
                assert page.locator("html").get_attribute("lang")=="en"
                assert category.locator("option").first.inner_text()=="All categories"
                query.fill("machine learning")
                assert target.is_visible()
            self.check("41-package filter, category, empty, clear, hash recovery and English",filters)
        finally:
            context.close()
        no_js,violations=self.context(390,no_js=True)
        try:
            p=no_js.new_page()
            def fallback():
                self.go(p,"pages/packages.html")
                assert p.locator("article.package-entry:visible").count()==41
                assert not p.locator("#package-filter-controls").is_visible()
            self.check("41-package catalog without JavaScript",fallback)
        finally:
            no_js.close()

    def storage_fallback(self):
        context, violations = self.context(390, storage_broken=True)
        page = context.new_page()
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        try:
            def test():
                self.go(page,"pages/guide.html")
                m=page.evaluate(METRICS)
                assert m["mainVisible"] and m["bodyOpacity"]!="0"
                assert not errors, f"localStorageを拒むとJS例外: {errors}"
            self.check("blocked localStorage fallback",test)
        finally:
            context.close()


def executable(args):
    if args.executable:
        return args.executable
    if sys.platform == "darwin":
        chrome = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
        if chrome.is_file():
            return str(chrome)
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--page", action="append", help="対象ページ経路。index.htmlを指定可。未指定は全ページ")
    parser.add_argument("--smoke-only",action="store_true",help="表示テストのみ（旧アンカー・操作・404を省略）")
    parser.add_argument("--quick",action="store_true",help="1440px・390px・390px英語だけで反復確認")
    parser.add_argument("--screenshots", type=Path)
    parser.add_argument("--metrics-json", type=Path)
    parser.add_argument("--axe", type=Path, help="axe-coreのローカルJS（WCAG監査を追加）")
    parser.add_argument("--executable", default=os.environ.get("HAJIMU_BROWSER_EXECUTABLE"))
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    root = args.root.resolve()
    routes = ["" if f.name == "index.html" and f.parent == root else f.relative_to(root).as_posix()
              for f in public_pages(root)]
    if args.page:
        wanted={"" if x=="index.html" else x for x in args.page}
        routes=[r for r in routes if r in wanted]
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(PreviewHandler, directory=str(root)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_port}{PREFIX}"
    try:
        with sync_playwright() as playwright:
            kwargs = {}
            if path := executable(args):
                kwargs["executable_path"] = path
            browser = playwright.chromium.launch(headless=True, **kwargs)
            audit = Audit(browser, base, args.screenshots, args.axe)
            modes=[{"width":1440},{"width":390},{"width":390,"lang":"en"}] if args.quick else [
                {"width":1440}, {"width":768}, {"width":390}, {"width":320},
                {"width":390,"lang":"en"}, {"width":1440,"dark":True},
                {"width":390,"no_js":True},
            ]
            for mode in modes:
                audit.smoke_mode(routes, **mode)
            if not args.smoke_only:
                audit.deep_links()
                audit.keyboard_and_controls()
                audit.mobile_and_missing()
                audit.storage_fallback()
                audit.package_catalog()
            # 配信条件のroot側も確認（404はproject siteの公開パスを使用）。
            audit.base = f"http://127.0.0.1:{server.server_port}/"
            audit.smoke_mode(routes, width=1440, label="root preview")
            browser.close()
            if args.metrics_json:
                args.metrics_json.write_text(json.dumps(audit.metrics,ensure_ascii=False,indent=2)+"\n", encoding="utf-8")
            print(f"{audit.passed} browser groups passed; {len(audit.errors)} failures")
            if audit.errors:
                print("\n".join(audit.errors),file=sys.stderr)
                return 1
            return 0
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    sys.exit(main())
