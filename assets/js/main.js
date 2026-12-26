/* Shared documentation interface. Progressive enhancement; no remote API. */
var I18N = {
    ja: {
        "nav.home":       "ホーム",
        "nav.guide":      "始める",
        "nav.reference":  "リファレンス",
        "nav.examples":   "作例",
        "nav.packages":   "パッケージ",
        "nav.plugins":    "プラグイン開発",
        "nav.faq":        "FAQ",
        "nav.contribute": "貢献",
        "lang.toggle":    "English",
        "index.hero.sub":       "日本語を第一構文に、function / if / for などの英語 alias でも書けるオープンソース言語。",
        "index.cta.start":      "今すぐ始める",
        "index.cta.docs":       "ドキュメントを読む",
        "index.s.features":     "特徴",
        "index.s.quickstart":   "クイックスタート",
        "index.s.requirements": "要件",
        "index.s.why":          "なぜはじむ？",
        "index.s.philosophy":   "設計思想",
        "index.s.stats":        "統計",
        "index.s.community":    "コミュニティ",
        "index.stat.builtins":  "組み込み関数",
        "index.stat.tests":     "自動テスト",
        "index.stat.docs":      "最新リリース",
        "index.stat.warnings":  "ソース拡張子",
        "index.community.body": "はじむはオープンソースプロジェクトです。バグ報告・機能提案・コード貢献など、あらゆる形の参加を歓迎します。",
        "guide.title":       "始めるガイド",
        "guide.s1":          "1. インストール",
        "guide.s1.desc":     "GitHubからソースコードをクローンして、ビルドしてください。",
        "guide.req":         "要件",
        "guide.verify":      "検証",
        "guide.verify.desc": "インストール後、以下のコマンドで動作確認してください。",
        "guide.s2":          "2. はじめてのプログラム",
        "guide.s2.desc1":    "テキストエディタで <code>hello.jp</code> というファイルを作成し、以下のコードを入力してください。英語 alias を中心に書く場合は <code>hello.haj</code> や <code>hello.hajimu</code> も使えます。",
        "guide.s2.desc2":    "次に、コマンドラインで以下を実行します。",
        "guide.s2.congrats": "おめでとうございます！最初のプログラムが完成しました。",
        "guide.s3":          "3. 基本概念",
        "guide.s4":          "4. 制御構造",
        "guide.s5":          "5. 関数",
        "guide.s6":          "6. 配列とリスト内包表記",
        "guide.s7":          "7. クラスとオブジェクト",
        "guide.next":        "次のステップ",
        "ref.title":          "リファレンスマニュアル",
        "ref.toc":            "目次",
        "ref.s.basics":       "基本構文",
        "ref.s.types":        "データ型",
        "ref.s.operators":    "演算子",
        "ref.s.control":      "制御構造",
        "ref.s.functions":    "関数",
        "ref.s.arrays":       "配列",
        "ref.s.strings":      "文字列",
        "ref.s.dicts":        "辞書",
        "ref.s.classes":      "クラス",
        "ref.s.builtins":     "組み込み関数",
        "ref.s.platform":     "プラットフォーム定数",
        "ref.s.plugins":      "C拡張プラグイン",
        "ref.s.packages":     "パッケージ管理",
        "ref.viewfull":       "完全な仕様を見る →",
        "ref.platform.title": "プラットフォーム機能",
        "ref.platform.desc":  "はじむはプラットフォームに応じた拡張機能をパッケージとして提供します。",
        "ref.platform.table": "各パッケージの対応プラットフォーム",
        "ref.platform.usage": "使用例",
        "ref.platform.auto":  "自動検出",
        "pkg.title":        "公式パッケージ一覧",
        "pkg.desc":         "はじむの豊富な公式パッケージを使えば、GUI・ゲーム・Web・音声・物理演算など幅広い分野のアプリを日本語で開発できます。",
        "pkg.install":      "インストール方法",
        "pkg.install.desc": "hajimu パッケージ 追加 コマンドでパッケージを追加します。",
        "pkg.catalog":      "パッケージ一覧",
        "pkg.json.title":   "hajimu.json について",
        "pkg.json.desc":    "パッケージ設定ファイル hajimu.json に依存関係を記述します。",
        "pkg.platforms":    "対応プラットフォーム",
        "pkg.plat.desc":    "各パッケージの対応状況は以下の通りです。",
        "examples.title":   "コード例",
        "gui.title":        "GUIパッケージ",
        "plugins.title":    "プラグイン開発ガイド",
        "faq.title":        "よくある質問 (FAQ)",
        "contribute.title": "貢献する",
        "footer.about":      "はじむについて",
        "footer.resources":  "リソース",
        "footer.community":  "コミュニティ",
        "footer.legal":      "法的情報",
        "footer.copy":       "はじむプロジェクト",
        "footer.tutorial":   "チュートリアル",
        "footer.api":        "APIリファレンス",
        "footer.pkglist":    "パッケージ一覧",
        "footer.plugindev":  "プラグイン開発",
        "footer.guidev":     "GUI開発ガイド",
        "footer.codeex":     "コード例",
        "footer.faqlink":    "よくある質問",
        "footer.download":   "ダウンロード",
        "footer.contrib":    "貢献する",
        "footer.buglink":    "バグ報告",
        "footer.discussion": "ディスカッション",
        "footer.license":    "ライセンス",
        "footer.privacy":    "プライバシーポリシー",
        "footer.terms":      "利用規約",
    },
    en: {
        "nav.home":       "Home",
        "nav.guide":      "Get Started",
        "nav.reference":  "Reference",
        "nav.examples":   "Examples",
        "nav.packages":   "Packages",
        "nav.plugins":    "Plugin Dev",
        "nav.faq":        "FAQ",
        "nav.contribute": "Contribute",
        "lang.toggle":    "日本語",
        "index.hero.sub":       "Japanese-first syntax with practical English aliases such as function, if, and for.",
        "index.cta.start":      "Get Started",
        "index.cta.docs":       "Read the Docs",
        "index.s.features":     "Features",
        "index.s.quickstart":   "Quick Start",
        "index.s.requirements": "Requirements",
        "index.s.why":          "Why Hajimu?",
        "index.s.philosophy":   "Design Philosophy",
        "index.s.stats":        "Stats",
        "index.s.community":    "Community",
        "index.stat.builtins":  "Built-in Functions",
        "index.stat.tests":     "Automated Tests",
        "index.stat.docs":      "Latest Release",
        "index.stat.warnings":  "Source Extensions",
        "index.community.body": "Hajimu is an open-source project. We welcome bug reports, feature requests, code contributions, and any form of participation.",
        "guide.title":       "Getting Started",
        "guide.s1":          "1. Installation",
        "guide.s1.desc":     "Clone the repository from GitHub and build it.",
        "guide.req":         "Requirements",
        "guide.verify":      "Verify Installation",
        "guide.verify.desc": "After installation, run the following command to verify.",
        "guide.s2":          "2. Your First Program",
        "guide.s2.desc1":    "Create <code>hello.jp</code> in your text editor and enter the following code. You can also use <code>hello.haj</code> or <code>hello.hajimu</code> for English-alias oriented examples.",
        "guide.s2.desc2":    "Then run the following command in your terminal.",
        "guide.s2.congrats": "Congratulations! Your first program is complete.",
        "guide.s3":          "3. Basic Concepts",
        "guide.s4":          "4. Control Flow",
        "guide.s5":          "5. Functions",
        "guide.s6":          "6. Arrays &amp; List Comprehensions",
        "guide.s7":          "7. Classes &amp; Objects",
        "guide.next":        "Next Steps",
        "ref.title":          "Reference Manual",
        "ref.toc":            "Contents",
        "ref.s.basics":       "Basic Syntax",
        "ref.s.types":        "Data Types",
        "ref.s.operators":    "Operators",
        "ref.s.control":      "Control Flow",
        "ref.s.functions":    "Functions",
        "ref.s.arrays":       "Arrays",
        "ref.s.strings":      "Strings",
        "ref.s.dicts":        "Dictionaries",
        "ref.s.classes":      "Classes",
        "ref.s.builtins":     "Built-in Functions",
        "ref.s.platform":     "Platform Constants",
        "ref.s.plugins":      "C Extension Plugins",
        "ref.s.packages":     "Package Management",
        "ref.viewfull":       "View Full Spec →",
        "ref.platform.title": "Platform Features",
        "ref.platform.desc":  "Hajimu provides platform-specific extensions as packages.",
        "ref.platform.table": "Platform support per package",
        "ref.platform.usage": "Usage",
        "ref.platform.auto":  "Auto-detect",
        "pkg.title":        "Official Packages",
        "pkg.desc":         "Hajimu's official packages enable you to build GUI apps, games, web servers, audio tools and more — all in Japanese.",
        "pkg.install":      "How to Install",
        "pkg.install.desc": "Add packages with the hajimu パッケージ 追加 command.",
        "pkg.catalog":      "Package List",
        "pkg.json.title":   "About hajimu.json",
        "pkg.json.desc":    "Describe dependencies in the hajimu.json package config file.",
        "pkg.platforms":    "Supported Platforms",
        "pkg.plat.desc":    "Platform compatibility for each package is shown below.",
        "examples.title":   "Code Examples",
        "gui.title":        "GUI Package",
        "plugins.title":    "Plugin Development Guide",
        "faq.title":        "Frequently Asked Questions (FAQ)",
        "contribute.title": "Contributing",
        "footer.about":      "About Hajimu",
        "footer.resources":  "Resources",
        "footer.community":  "Community",
        "footer.legal":      "Legal",
        "footer.copy":       "Hajimu Project",
        "footer.tutorial":   "Tutorial",
        "footer.api":        "API Reference",
        "footer.pkglist":    "Package List",
        "footer.plugindev":  "Plugin Dev",
        "footer.guidev":     "GUI Dev Guide",
        "footer.codeex":     "Code Examples",
        "footer.faqlink":    "FAQ",
        "footer.download":   "Download",
        "footer.contrib":    "Contribute",
        "footer.buglink":    "Report a Bug",
        "footer.discussion": "Discussion",
        "footer.license":    "License",
        "footer.privacy":    "Privacy Policy",
        "footer.terms":      "Terms of Use",
    }
};

(() => {
    "use strict";

    // The script URL, not the current document path, is the base for every local link.
    // This works on the custom domain, local files, and a GitHub Pages project subpath.
    const scriptURL = document.currentScript?.src || new URL("assets/js/main.js", document.baseURI).href;
    const siteRoot = new URL("../../", scriptURL);
    const href = path => new URL(path, siteRoot).href;
    const currentURL = new URL(location.href);
    currentURL.hash = "";
    currentURL.search = "";

    const readSetting = key => {
        try { return localStorage.getItem(key); } catch (_) { return null; }
    };
    const writeSetting = (key, value) => {
        try { localStorage.setItem(key, value); } catch (_) { /* usable without storage */ }
    };
    const themePreference = readSetting("hajimu-theme");
    if (themePreference === "light" || themePreference === "dark") {
        document.documentElement.dataset.theme = themePreference;
    }

    const labels = {
        ja: {search: "検索", searchDocs: "ドキュメントを検索", placeholder: "関数、パッケージ、エラーなど", close: "閉じる", idle: "ドキュメント内をキーワードで検索", none: "該当する項目は見つかりませんでした。別の語で検索してください。", results: n => n + "件の検索結果", hint: "↑ ↓ で移動 · Enterで開く · Escで閉じる", learn: "学ぶ", reference: "リファレンス", develop: "開発", project: "プロジェクト", home: "ホーム", guide: "入門ガイド", examples: "作例・実践作品", language: "言語リファレンス", packages: "公式パッケージ", gui: "GUI開発", plugins: "プラグイン開発", faq: "FAQ", contribute: "貢献ガイド", all: "ドキュメント一覧", toc: "このページ", copy: "コピー", copied: "コピー済み", failed: "選択してコピー", dark: "ダークモードに切り替え", light: "ライトモードに切り替え", menu: "メニュー", top: "ページ先頭へ戻る", skip: "本文へ移動", anchor: "この見出しへのリンク", version: "最新リリース v1.5.2", translation: ""},
        en: {search: "Search", searchDocs: "Search documentation", placeholder: "Functions, packages, errors…", close: "Close", idle: "Search these documentation pages by keyword", none: "No results. Try another keyword.", results: n => n + " results", hint: "↑ ↓ navigate · Enter open · Esc close", learn: "Learn", reference: "Reference", develop: "Development", project: "Project", home: "Home", guide: "Getting started", examples: "Examples and projects", language: "Language reference", packages: "Official packages", gui: "GUI development", plugins: "Plugin development", faq: "FAQ", contribute: "Contributing", all: "All documentation", toc: "On this page", copy: "Copy", copied: "Copied", failed: "Select to copy", dark: "Switch to dark theme", light: "Switch to light theme", menu: "Navigation", top: "Back to top", skip: "Skip to content", anchor: "Link to this heading", version: "Latest release v1.5.2", translation: "English navigation and translated passages are available. Untranslated reference material remains in Japanese."}
    };
    const navGroups = [
        ["learn", [["guide","pages/guide.html"],["examples","pages/examples.html"]]],
        ["reference", [["language","pages/reference.html"],["packages","pages/packages.html"]]],
        ["develop", [["gui","pages/gui.html"],["plugins","pages/plugins.html"]]],
        ["project", [["faq","pages/faq.html"],["contribute","pages/contributing.html"]]]
    ];
    let lang = readSetting("hajimu-lang") === "en" ? "en" : "ja";
    let currentHeadings = [];
    let breadcrumbHeading = null;
    let breadcrumbLabel = null;
    let updateSearch = null;
    let updateTheme = null;
    const t = key => labels[lang][key] || key;
    const node = (name, attrs = {}, text = "") => {
        const el = document.createElement(name);
        Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
        el.textContent = text;
        return el;
    };
    const icon = type => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("class", "icon");
        svg.setAttribute("aria-hidden", "true");
        const paths = {
            search: "M21 21L16.4 16.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z",
            sun: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0z",
            moon: "M20.5 15a8.8 8.8 0 0 1-11.5-11A9 9 0 1 0 20.5 15z"
        };
        const p = document.createElementNS(svg.namespaceURI, "path");
        p.setAttribute("d", paths[type]);
        svg.append(p);
        return svg;
    };

    // Existing HTML translations are kept. These HTML snippets are the fixed dictionary
    // above, never search input or external content. Unpaired Japanese content stays visible.
    function applyLanguage(next) {
        lang = next === "en" ? "en" : "ja";
        document.documentElement.lang = lang;
        document.body.classList.toggle("lang-en", lang === "en");
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const value = I18N[lang]?.[el.dataset.i18n];
            if (value !== undefined && !el.hasAttribute("data-ui-label")) el.textContent = value;
        });
        document.querySelectorAll("[data-i18n-html]").forEach(el => {
            const value = I18N[lang]?.[el.dataset.i18nHtml];
            if (value !== undefined) el.innerHTML = value; // static author-provided strings only
        });
        document.querySelectorAll(".i18n-ja,.i18n-en,.i18n-ja-inline,.i18n-en-inline").forEach(el => {
            const isJa = el.classList.contains("i18n-ja") || el.classList.contains("i18n-ja-inline");
            const alternate = isJa ? ".i18n-en,.i18n-en-inline" : ".i18n-ja,.i18n-ja-inline";
            const paired = !!el.parentElement?.querySelector(alternate);
            el.classList.toggle("i18n-unpaired", !paired);
        });
        document.querySelectorAll("[data-ui-label]").forEach(el => {
            el.textContent = t(el.dataset.uiLabel);
        });
        const langButton = document.getElementById("lang-toggle");
        if (langButton) {
            langButton.textContent = lang === "en" ? "日本語" : "English";
            langButton.setAttribute("aria-label", lang === "en" ? "日本語表示に切り替え" : "Switch to English");
        }
        const note = document.querySelector(".translation-note");
        if (note) note.hidden = lang !== "en";
        const searchButton = document.querySelector(".search-open");
        if (searchButton) {
            const shortcut=searchButton.querySelector("kbd")?.textContent||"";
            searchButton.setAttribute("aria-label", (t("search")+" "+shortcut).trim());
        }
        const menu = document.querySelector(".hamburger");
        if (menu) menu.setAttribute("aria-label", t("menu"));
        document.querySelectorAll(".heading-anchor").forEach(el => el.setAttribute("aria-label", t("anchor")));
        const top = document.querySelector("#scrollTop,#scroll-top");
        if (top) top.setAttribute("aria-label", t("top"));
        if (updateSearch) updateSearch();
        if (updateTheme) updateTheme();
        refreshTocLabels();
    }

    function initHeader() {
        const header = document.querySelector(".header-content");
        const navigation = header?.querySelector("nav");
        if (!header || !navigation) return;

        if (!navigation.id) navigation.id = "site-navigation";
        navigation.setAttribute("aria-label", "Main navigation");
        // Keep the complete static navigation for narrow screens and no-JS use.
        navigation.querySelectorAll("a").forEach(link => {
            const key = link.dataset.i18n || "";
            const home = link.href === href("index.html") || /\/index\.html$/.test(new URL(link.href).pathname);
            const primary = ["nav.guide","nav.reference","nav.packages","nav.examples"].includes(key) ||
                /\/(guide|reference|packages|examples)\.html$/.test(new URL(link.href).pathname) ||
                /^https:\/\/github\.com\/ReoShiozawa\/hajimu\/?$/.test(link.href);
            if (home || !primary) link.classList.add("secondary-nav-link");
            if (link.classList.contains("active")) link.setAttribute("aria-current", "page");
        });
        const hamburger = header.querySelector(".hamburger");
        if (hamburger) {
            hamburger.type = "button";
            hamburger.setAttribute("aria-controls", navigation.id);
            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", t("menu"));
            const close = () => {
                navigation.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            };
            hamburger.addEventListener("click", () => {
                const open = navigation.classList.toggle("active");
                hamburger.setAttribute("aria-expanded", String(open));
            });
            navigation.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
            document.addEventListener("keydown", e => {
                if (e.key === "Escape" && navigation.classList.contains("active")) {
                    close();
                    hamburger.focus();
                }
            });
            matchMedia("(min-width: 981px)").addEventListener("change", e => { if (e.matches) close(); });
        }

        const controls = node("div", {class:"site-tools"});
        const searchButton = node("button", {type: "button", class:"tool-button search-open", "aria-label":t("search"), "aria-haspopup":"dialog", "aria-keyshortcuts":"Control+K Meta+K /"});
        searchButton.append(icon("search"), node("span", {class:"search-label","data-ui-label":"search"},t("search")), node("kbd",{"aria-hidden":"true"},/Mac|iPhone|iPad/.test(navigator.platform)?"⌘ K":"Ctrl K"));
        controls.append(searchButton);
        const themeButton = node("button", {type:"button",class:"tool-button theme-button"});
        controls.append(themeButton);

        const darkSystem = matchMedia("(prefers-color-scheme: dark)");
        const darkActive = () => document.documentElement.dataset.theme === "dark" ||
            (!document.documentElement.dataset.theme && darkSystem.matches);
        updateTheme = () => {
            const dark = darkActive();
            themeButton.replaceChildren(icon(dark ? "sun" : "moon"));
            themeButton.setAttribute("aria-label", dark ? t("light") : t("dark"));
            themeButton.title = dark ? t("light") : t("dark");
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.content = dark ? "#151b21" : "#ffffff";
        };
        themeButton.addEventListener("click", () => {
            const next = darkActive() ? "light" : "dark";
            document.documentElement.dataset.theme = next;
            writeSetting("hajimu-theme", next);
            updateTheme();
        });
        darkSystem.addEventListener("change", updateTheme);
        updateTheme();

        const langButton = document.getElementById("lang-toggle");
        if (langButton) {
            langButton.type = "button";
            controls.append(langButton);
            langButton.addEventListener("click", () => {
                const next = lang === "ja" ? "en" : "ja";
                writeSetting("hajimu-lang", next);
                applyLanguage(next);
            });
        }
        header.append(controls);
        initSearch(searchButton);
    }

    function currentPage(path) {
        const target = new URL(href(path));
        return currentURL.href === target.href ||
            (path === "index.html" && currentURL.href === siteRoot.href);
    }

    const compactText = value => value.normalize("NFKC").replace(/\s+/gu, " ").trim();
    function slug(text) {
        return compactText(text).toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g,"").slice(0,110) || "section";
    }
    function headingId(heading) {
        if (heading.id) return heading.id;
        const section = heading.closest("section[id],article[id]");
        if (section && section.querySelector("h1,h2,h3,h4") === heading) return section.id;
        const base = slug(heading.textContent);
        let id = base, n = 2;
        while (document.getElementById(id)) id = base + "-" + n++;
        heading.id = id;
        return id;
    }
    function visibleHeadingText(heading) {
        // Read only the selected language, including the original inline translation classes.
        // Retain non-translated prefixes and headings that have no alternate language.
        const clone = heading.cloneNode(true);
        const ja = ".i18n-ja,.i18n-ja-inline";
        const en = ".i18n-en,.i18n-en-inline";
        if (clone.querySelector(ja) && clone.querySelector(en)) {
            clone.querySelectorAll(lang === "en" ? ja : en).forEach(el => el.remove());
        }
        clone.querySelectorAll(".heading-anchor").forEach(el => el.remove());
        return compactText(clone.textContent);
    }
    function makeNavigation(className) {
        const aside = node("nav", {class: className, "aria-label":"Documentation"});
        for (const [group, pages] of navGroups) {
            aside.append(node("p",{class:"docs-nav-group","data-ui-label":group},t(group)));
            const list = node("ul");
            for (const [key,path] of pages) {
                const a = node("a", {href:href(path),"data-ui-label":key},t(key));
                if (currentPage(path)) a.setAttribute("aria-current","page");
                const li = node("li"); li.append(a); list.append(li);
            }
            aside.append(list);
        }
        return aside;
    }
    function refreshTocLabels() {
        if (breadcrumbHeading && breadcrumbLabel) breadcrumbLabel.textContent = visibleHeadingText(breadcrumbHeading);
        for (const heading of currentHeadings) {
            for (const link of heading.links || []) link.textContent = visibleHeadingText(heading.el);
        }
    }

    function makeTocList(headings) {
        const list = node("ul");
        const minLevel = Math.min(...headings.map(h=>Number(h.el.tagName[1])));
        for (const h of headings) {
            const a = node("a",{href:"#"+encodeURIComponent(h.id)},visibleHeadingText(h.el));
            const li = node("li",{class:Number(h.el.tagName[1])>minLevel?"toc-sub":"toc-main"});
            li.append(a); list.append(li); h.links.push(a);
        }
        return list;
    }
    function initDocs(main) {
        if (main.classList.contains("home-main") || document.body.classList.contains("home-page")) {
            [...main.querySelectorAll("h1,h2,h3,h4")].forEach(headingId);
            currentHeadings = [...main.querySelectorAll("h2,h3")].map(el=>({el,id:headingId(el),links:[]}));
            return;
        }
        // Original pages have a local .sidebar inside an inline two-column grid.
        // Move it into the generated TOC via its original anchors; don't rewrite any section IDs.
        const oldSidebar = main.querySelector(".sidebar");
        if (oldSidebar) {
            if (oldSidebar.parentElement?.children.length === 2) oldSidebar.parentElement.classList.add("legacy-doc-grid");
            oldSidebar.remove();
        }

        const content = node("div", {class:"docs-content"});
        while (main.firstChild) content.append(main.firstChild);
        const primary = content.querySelector("h1,h2");
        // Generate stable IDs even for h4 entries used by offline search.
        [...content.querySelectorAll("h1,h2,h3,h4")].forEach(headingId);
        let headings = [...content.querySelectorAll("h2,h3")].filter(el => el !== primary);
        // Legacy reference pages use h3 as their main section headings. Include h4 only
        // if it would be useful on a small page; thousands of individual APIs don't crowd the TOC.
        currentHeadings = headings.map(el => ({el,id:headingId(el),links:[]}));
        for (const h of currentHeadings) {
            const a = node("a", {class:"heading-anchor",href:"#"+encodeURIComponent(h.id),"aria-label":t("anchor")}, "#");
            h.el.append(a);
        }

        const sidebar = node("aside",{class:"docs-navigation"});
        sidebar.append(node("a",{class:"docs-nav-version",href:"https://github.com/ReoShiozawa/hajimu/releases/tag/v1.5.2","data-ui-label":"version"},t("version")),makeNavigation("docs-menu"));
        const mobileNav = node("details",{class:"mobile-doc-nav"});
        mobileNav.append(node("summary",{"data-ui-label":"all"},t("all")),makeNavigation("mobile-doc-menu"));

        const breadcrumb = node("div",{class:"breadcrumb"});
        const home = node("a",{href:href("index.html"),"data-ui-label":"home"},t("home"));
        const breadcrumbText = primary ? visibleHeadingText(primary) : document.title;
        breadcrumbHeading=primary;
        breadcrumbLabel=node("span",{},breadcrumbText);
        breadcrumb.append(home,node("span",{"aria-hidden":"true"},"/"),breadcrumbLabel);
        const translation = node("p",{class:"translation-note","data-ui-label":"translation"},t("translation"));
        translation.hidden = lang !== "en";

        const toc = node("aside",{class:"docs-toc","aria-label":"On this page"});
        const mobileToc = node("details",{class:"mobile-toc"});
        if (currentHeadings.length) {
            toc.append(node("p",{class:"toc-title","data-ui-label":"toc"},t("toc")),makeTocList(currentHeadings));
            // Preserve a manually authored table of contents in the mobile disclosure.
            // The desktop uses one TOC only, avoiding duplicated navigation in the article.
            if(oldSidebar) {
                const oldTitle=oldSidebar.querySelector("h2,h3");
                if(oldTitle) oldTitle.hidden=true;
                oldSidebar.classList.add("mobile-original-toc");
            }
            mobileToc.append(node("summary",{"data-ui-label":"toc"},t("toc")),oldSidebar||makeTocList(currentHeadings));
            mobileToc.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mobileToc.open=false;}));
        }
        content.prepend(breadcrumb, mobileNav, mobileToc, translation);
        if (!currentHeadings.length) { mobileToc.hidden=true; toc.hidden=true; main.classList.add("no-toc"); }
        main.classList.add("document-shell");
        main.append(sidebar,content,toc);

        // Use the topmost section above the reading position rather than scrolling the page
        // in response to a sidebar click. Only reflect the current location.
        let requested = false;
        const updateActive = () => {
            let active = currentHeadings[0];
            for (const h of currentHeadings) {
                if (h.el.getBoundingClientRect().top <= 112) active = h;
            }
            for (const h of currentHeadings) for (const link of h.links) {
                if (h===active) link.setAttribute("aria-current","location");
                else link.removeAttribute("aria-current");
            }
            requested = false;
        };
        window.addEventListener("scroll", () => {
            if (!requested) { requested = true; requestAnimationFrame(updateActive); }
        }, {passive:true});
        updateActive();
        // Old links to a page section continue to work after layout conversion.
        if (location.hash) requestAnimationFrame(() => {
            try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch (_) { /* invalid fragment */ }
        });
    }

    // Syntax color is purely presentational: copy always reads the original text.
    const keywords = new Set(("関数 変数 定数 もし なら それ以外 それ以外もし 終わり 戻す 各 を の中 繰り返す 間 繰返す 取り込む として クラス 新規 自分 継承 初期化 真 偽 無 試行 捕獲 投げる 中断 続ける かつ または でない 並列 非同期 待機 function var const if then else elif end return for in while import as class new self extends constructor true false null try catch throw break continue and or not async await static enum struct typedef int void char double bool include define switch case default").split(" "));
    const pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|[\p{L}_][\p{L}\p{N}_]*)/gu;
    function highlight(pre, language) {
        const target = pre.querySelector("code") || pre;
        if (target.children.length || ["Shell","Text","CSS","HTML"].includes(language)) return;
        const source = target.textContent;
        const frag = document.createDocumentFragment();
        let cursor = 0;
        for (const match of source.matchAll(pattern)) {
            const token = match[0], at = match.index;
            frag.append(document.createTextNode(source.slice(cursor,at)));
            let cls = "";
            if (token.startsWith("//")||token.startsWith("/*")||token.startsWith("#")) cls="comment";
            else if (token[0]==='"'||token[0]==="'") cls="string";
            else if (/^\d/.test(token)) cls="number";
            else if (keywords.has(token)) cls="keyword";
            else if (/^\s*\(/.test(source.slice(at+token.length))) cls="function";
            frag.append(cls ? node("span",{class:"tok-"+cls},token) : document.createTextNode(token));
            cursor=at+token.length;
        }
        frag.append(document.createTextNode(source.slice(cursor)));
        target.replaceChildren(frag);
    }
    function codeLanguage(pre) {
        const code=pre.querySelector("code");
        const classes=pre.className+" "+(code?.className||"");
        const explicit=(pre.dataset.language||code?.dataset.language||classes.match(/language-([\w+-]+)/)?.[1] || "").toLowerCase();
        const names={hajimu:"Hajimu",jp:"Hajimu",shell:"Shell",bash:"Shell",sh:"Shell",zsh:"Shell",console:"Shell",text:"Text",plaintext:"Text",output:"Text",json:"JSON",python:"Python",py:"Python",css:"CSS",html:"HTML",xml:"HTML",javascript:"JavaScript",js:"JavaScript",typescript:"TypeScript",ts:"TypeScript",c:"C",cpp:"C++","c++":"C++",rust:"Rust",rs:"Rust",sql:"SQL",yaml:"YAML",yml:"YAML",toml:"TOML"};
        if (names[explicit]) return names[explicit];
        if (/^\s*(\$\s|hajimu\s|brew\s|git clone|cd\s|make\s|gcc\s|curl\s)/.test(pre.textContent)) return "Shell";
        if (/^\s*#include\b/.test(pre.textContent)) return "C";
        if (/^\s*\{\s*"/.test(pre.textContent)) return "JSON";
        if (/^\s*(def\s|import\s+numpy|from\s+\w+\s+import\s)/.test(pre.textContent)) return "Python";
        return "Hajimu";
    }
    async function copyText(text) {
        try {
            if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
        } catch (_) { /* allow same-page copy fallback */ }
        const field = node("textarea",{"aria-hidden":"true",tabindex:"-1"});
        Object.assign(field.style,{position:"fixed",left:"-10000px",top:"0"});
        field.value=text;
        document.body.append(field);
        const focus = document.activeElement;
        field.select();
        let copied=false;
        try { copied=document.execCommand("copy"); } catch (_) { /* browser denied clipboard */ }
        field.remove(); focus?.focus();
        return copied;
    }
    function initCodeBlocks(main) {
        for (const pre of main.querySelectorAll("pre")) {
            if (pre.closest(".code-shell[data-enhanced],.code-example[data-enhanced]")) continue;
            const original = pre.textContent;
            let wrapper=pre.parentElement;
            if (!wrapper.matches(".code-example,.code-shell") || wrapper.querySelectorAll("pre").length!==1) {
                const shell=node("div",{class:"code-shell"});
                pre.before(shell); shell.append(pre); wrapper=shell;
            }
            wrapper.dataset.enhanced="true";
            const language=codeLanguage(pre);
            const toolbar=node("div",{class:"code-toolbar"});
            const button=node("button",{type:"button",class:"copy-button","data-ui-label":"copy"},t("copy"));
            const live=node("span",{class:"copy-status","aria-live":"polite"});
            toolbar.append(node("span",{},language),live,button);
            wrapper.prepend(toolbar);
            highlight(pre,language);
            let timer;
            button.addEventListener("click",async () => {
                clearTimeout(timer);
                const success=await copyText(original);
                button.textContent=t(success?"copied":"failed");
                live.textContent=button.textContent;
                if (!success) {
                    const range=document.createRange(); range.selectNodeContents(pre);
                    const selection=window.getSelection(); selection?.removeAllRanges(); selection?.addRange(range);
                }
                timer=setTimeout(()=>{button.textContent=t("copy");live.textContent="";},1800);
            });
            pre.tabIndex=0;
        }
        for (const table of main.querySelectorAll("table")) {
            if (table.parentElement.classList.contains("table-scroll") || table.closest(".package-table-wrap,.table-wrap")) continue;
            const wrap=node("div",{class:"table-scroll",tabindex:"0","aria-label":lang==="en"?"Scrollable table":"横スクロールできる表"});
            table.before(wrap); wrap.append(table);
        }
    }

    function initHeroTabs() {
        const tabs=[...document.querySelectorAll(".hero-tabs [role=tab]")];
        if (!tabs.length) return;
        const choose=tab=>{
            for (const item of tabs) {
                item.setAttribute("aria-selected",String(item===tab));
                item.tabIndex=item===tab?0:-1;
                const panel=document.getElementById(item.getAttribute("aria-controls"));
                if(panel) panel.hidden=item!==tab;
            }
        };
        tabs.forEach((tab,i)=>{
            tab.addEventListener("click",()=>choose(tab));
            tab.addEventListener("keydown",e=>{
                if (!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
                e.preventDefault();
                const index=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
                choose(tabs[index]); tabs[index].focus();
            });
        });
        choose(tabs[0]);
    }

    // The generated index is static JavaScript data. No request is sent for a query.
    function initSearch(opener) {
        const dialog=node("dialog",{class:"search-dialog","aria-labelledby":"search-title"});
        const top=node("div",{class:"search-dialog-head"});
        const closeButton=node("button",{type:"button",class:"tool-button","data-ui-label":"close"},t("close"));
        top.append(node("h2",{id:"search-title","data-ui-label":"searchDocs"},t("searchDocs")),closeButton);
        const form=node("form",{class:"search-form",role:"search"});
        const input=node("input",{type:"search",autocomplete:"off",id:"doc-search-query","aria-label":t("searchDocs"),placeholder:t("placeholder")});
        form.append(input);
        const status=node("p",{class:"search-status","aria-live":"polite"},t("idle"));
        const results=node("ul",{class:"search-results","aria-label":"Search results"});
        const hint=node("p",{class:"search-hint","data-ui-label":"hint"},t("hint"));
        dialog.append(top,form,status,results,hint);
        document.body.append(dialog);
        let displayed=[];
        let previousFocus=null;
        function fallbackIndex() {
            return navGroups.flatMap(([,pages])=>pages.map(([key,path])=>({url:path,title:labels[lang][key],heading:"",text:""})));
        }
        function safeURL(path) {
            // Generated data must point only to a document within this site.
            if(typeof path!=="string"||! /^(index\.html|pages\/[A-Za-z0-9_-]+\.html)(?:#[^\s]*)?$/.test(path)) return null;
            return href(path);
        }
        const normalize = text => String(text||"").normalize("NFKC").toLocaleLowerCase().replace(/\s+/g," ");
        function candidateIndex() {
            const raw=Array.isArray(window.HAJIMU_SEARCH_INDEX)?window.HAJIMU_SEARCH_INDEX:fallbackIndex();
            return raw.filter(item=>item&&safeURL(item.url)).map(item=>({...item,title:String(item.title||""),heading:String(item.heading||""),text:String(item.text||"")}));
        }
        const searchIndex=candidateIndex();
        function resultURL(item) { return safeURL(item.url); }
        function render() {
            const q=normalize(input.value).trim().slice(0,180);
            const terms=q.split(" ").filter(Boolean);
            results.replaceChildren();
            let matches=[];
            if (terms.length) {
                matches=searchIndex.map(item=>{
                    const title=normalize(item.title), heading=normalize(item.heading+" "+(item.heading_en||"")), body=normalize(item.text+" "+(item.text_en||""));
                    if (!terms.every(term=>title.includes(term)||heading.includes(term)||body.includes(term))) return null;
                    let score=heading===q?150:heading.includes(q)?85:title.includes(q)?65:0;
                    for (const term of terms) score+=(heading.includes(term)?20:0)+(title.includes(term)?12:0)+(body.includes(term)?3:0);
                    return {item,score};
                }).filter(Boolean).sort((a,b)=>b.score-a.score);
                // A long section can have several chunks; show its best match only.
                const seen=new Set();
                matches=matches.filter(({item})=>{
                    const key=item.url+"|"+item.heading;
                    if(seen.has(key))return false;
                    seen.add(key); return true;
                });
                status.textContent=matches.length?t("results")(matches.length):t("none");
            } else {
                status.textContent=t("idle");
                matches=fallbackIndex().slice(0,8).map(item=>({item,score:0}));
            }
            displayed=matches.slice(0,14).map(({item})=>{
                const li=node("li");
                const a=node("a",{href:resultURL(item),class:"search-result"});
                const preferredHeading=lang==="en"?(item.heading_en||item.heading):item.heading;
                const preferredBody=lang==="en"?(item.text_en||item.text):item.text;
                a.append(node("strong",{},preferredHeading||item.title),node("small",{},preferredHeading?item.title:item.url));
                if(preferredBody) {
                    const text=compactText(preferredBody);
                    const pos=terms.length?normalize(text).indexOf(terms[0]):-1;
                    const start=Math.max(0,pos-42);
                    const snippet=text.slice(start,start+155);
                    a.append(node("span",{class:"search-snippet"},(start?"…":"")+snippet+(start+155<text.length?"…":"")));
                }
                a.addEventListener("click",()=>{
                    dismiss(false);
                    // Anchor navigation within the current document should also move keyboard
                    // focus out of the closed dialog, rather than leave it on a hidden result.
                    const target=new URL(a.href);
                    const fragment=target.hash;
                    target.hash=""; target.search="";
                    if(target.href===currentURL.href && fragment) requestAnimationFrame(()=>{
                        try {
                            const section=document.getElementById(decodeURIComponent(fragment.slice(1)));
                            if(section) { section.tabIndex=-1; section.focus({preventScroll:true}); }
                        } catch (_) { /* malformed fragment */ }
                    });
                });
                li.append(a); results.append(li); return a;
            });
        }
        const show=()=>{
            if(!dialog.open)previousFocus=document.activeElement;
            if(typeof dialog.showModal==="function") { if(!dialog.open)dialog.showModal(); }
            else { dialog.setAttribute("open","");dialog.setAttribute("aria-modal","true"); }
            input.focus();
            render();
        };
        const dismiss=(restore=true)=>{
            if(typeof dialog.close==="function" && dialog.open)dialog.close();
            else dialog.removeAttribute("open");
            if(restore)previousFocus?.focus();
        };
        opener.addEventListener("click",show);
        closeButton.addEventListener("click",()=>dismiss());
        dialog.addEventListener("cancel",e=>{e.preventDefault();dismiss();});
        dialog.addEventListener("click",e=>{if(e.target===dialog)dismiss();});
        input.addEventListener("input",render);
        form.addEventListener("submit",e=>{e.preventDefault();displayed[0]?.click();});
        dialog.addEventListener("keydown",e=>{
            if(e.key==="Escape"){e.preventDefault();dismiss();return;}
            if(!["ArrowDown","ArrowUp"].includes(e.key)||!displayed.length)return;
            e.preventDefault();
            const at=displayed.indexOf(document.activeElement);
            if(e.key==="ArrowDown")displayed[Math.min(at+1,displayed.length-1)]?.focus();
            else if(at<=0)input.focus();
            else displayed[at-1].focus();
        });
        document.addEventListener("keydown",e=>{
            const editable=e.target instanceof Element && e.target.closest("input,textarea,select,[contenteditable]");
            if((e.key.toLowerCase()==="k"&&(e.metaKey||e.ctrlKey))||(e.key==="/"&&!editable&&!e.metaKey&&!e.ctrlKey&&!e.altKey)) {
                e.preventDefault(); show();
            }
        });
        updateSearch=()=>{
            input.placeholder=t("placeholder"); input.setAttribute("aria-label",t("searchDocs"));
            if(dialog.open)render();
        };
    }

    function init() {
        const main=document.querySelector("main");
        if(!main)return;
        document.body.classList.add("js-ready");
        document.body.classList.remove("page-loading");
        if(!main.id)main.id="main-content";
        main.tabIndex=-1;
        if(!document.querySelector(".skip-link")) {
            const skip=node("a",{class:"skip-link",href:"#"+main.id,"data-ui-label":"skip"},t("skip"));
            document.body.prepend(skip);
        }
        initDocs(main);
        initHeader();
        initCodeBlocks(main);
        initHeroTabs();
        const scrollButton=document.querySelector("#scrollTop,#scroll-top");
        if(scrollButton){
            const check=()=>{scrollButton.style.display=window.scrollY>400?"block":"none";};
            window.addEventListener("scroll",check,{passive:true}); check();
            scrollButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
        }
        // External links opened by legacy pages cannot modify the window that opened them.
        document.querySelectorAll('a[target="_blank"]').forEach(a=>a.relList.add("noopener","noreferrer"));
        applyLanguage(lang);
    }
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
    else init();
})();
