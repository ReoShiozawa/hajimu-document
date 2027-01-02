# はじむ 公式ドキュメント

日本語構文・英語 alias を持つプログラミング言語「はじむ」の文書サイトです。

- [ドキュメント](https://reoshiozawa.github.io/hajimu-document/)
- [言語処理系](https://github.com/ReoShiozawa/hajimu)
- [実践作品・サンプル](https://github.com/ReoShiozawa/hajimu_sample)

## 変更を試す

本体のコミットと署名済み索引を確認した後、`node tools/sync-packages.cjs ../jp` で登録版・リンクを更新します。`--check` では差分だけを検査します。追加・削除されたAPIと実行時依存の説明は手動で点検し、以下の検索データも再生成してください。

このリポジトリのルートが GitHub Pages の配信元です。HTML、CSS、JavaScriptのみで配信し、通常の閲覧時にサーバー上でプログラムを実行する仕組みはありません。サイトのビルドや外部検索サービスも不要です。

~~~sh
# リポジトリのルートから
python3 -m http.server 8000 --bind 127.0.0.1
~~~

[ローカルプレビュー](http://127.0.0.1:8000/) を開きます。本番は /hajimu-document/ のサブパスなので、内部リンクや画像は原則相対パスで指定します。ファイルをブラウザで直接開くよりも、HTTPサーバーで確認してください。

## 構成

| ファイル | 内容 |
|---|---|
| index.html | 全体案内 |
| pages/guide.html | インストール、最初のプログラム、入門 |
| pages/reference.html | 言語仕様・組み込み機能 |
| pages/packages.html | 公式パッケージ一覧・利用例 |
| pages/examples.html | 実践作品、コード例 |
| pages/gui.html | GUIパッケージ |
| pages/plugins.html | 拡張プラグイン・パッケージ開発 |
| pages/faq.html / pages/contributing.html | FAQ・貢献 |
| assets/css/style.css | 共通のレイアウト、テーマ、幅に応じた表示 |
| assets/js/main.js | 操作、コード表示・コピー、検索等 |
| tools/build-search-index.py / assets/js/search-index.js | HTMLの検索データを生成して同梱 |
| robots.txt / sitemap.xml / 404.html | 公開URL・検索エンジンへの案内・リンク切れ時の入口 |
| tests/ | リンク、公開メタデータ、ブラウザ、実行例の回帰検査 |

## ドキュメントを編集する

1. 変更対象のHTMLを修正する。説明とコードが、対象リリース・対応するパッケージの仕様と一致するか確認する。
2. 既存のページパスと公開されている見出しのIDは維持する。見出しを改名するときも、旧URLから移動できるようにする。
3. 日本語と英語の説明がある場合は両方を更新する。検索に必要な語、コードと説明の区別、対応OSや版、例外条件を明記する。
4. 新しいページを公開する場合は共通ナビ、関連ページ、タイトル、description、canonical、OG、サイトマップを追加する。
5. 検索データを再生成し、差分を確認する。公開URLと検索結果のリンクが一致することを確認する。

~~~sh
python3 -B tools/build-search-index.py
python3 -B tests/check_site.py --write-sitemap
python3 -B tests/check_site.py
git diff -- assets/js/search-index.js sitemap.xml
~~~

検索データ・サイトマップはHTMLから決定的に生成します。検索データを手作業で書き換えたり、検証していないURL・更新日時を加えたりしないでください。旧公開URLとアンカーは tests/legacy-routes.json を基準に回帰チェックします。

## 公開前の検証

依存は検証用のみです。サイト本体は依存ライブラリの実行時ダウンロードを必要としません。

~~~sh
python3 -m venv /tmp/hajimu-doc-test
source /tmp/hajimu-doc-test/bin/activate
python -m pip install -r tests/requirements.txt

# Java 21を使用。従来のHTML検査と、現代のCSSに対応した同じ公式Nu系検証器を併用。
html5validator --root .
npm install --prefix /tmp/hajimu-vnu --ignore-scripts --no-audit --no-fund vnu-jar@26.12.22
find assets -type f -name '*.css' -print0 | xargs -0 java -jar /tmp/hajimu-vnu/node_modules/vnu-jar/build/dist/vnu.jar --errors-only --also-check-css index.html 404.html pages
python -B tests/check_site.py

# Chromiumの実ブラウザ検証。システムにChromeがある場合は既存の実行ファイルでも可。
python -m playwright install chromium
python -B tests/check_browser.py --screenshots /tmp/hajimu-doc-qa --metrics-json /tmp/hajimu-doc-metrics.json
~~~

macOSにChromeがある場合は自動検出するので、Chromiumを追加取得する必要はありません。Linux等で別のChromeを使う場合は --executable /path/to/chrome で指定できます。QA画像・ログはリポジトリ外に保存してください。

必要に応じて、WCAG 2.0/2.1 AAの自動検査を追加できます。

~~~sh
npm install --prefix /tmp/hajimu-a11y --ignore-scripts --no-audit --no-fund axe-core@4.14.1
python -B tests/check_browser.py --axe /tmp/hajimu-a11y/node_modules/axe-core/axe.min.js
~~~

ブラウザQAでは公開サブパスとローカルroot、デスクトップ、スマホ幅、言語切替、ダークテーマ、JavaScript無効時の表示、旧アンカー、キーボード操作、コピー、検索、横スクロール、エラー画面を確認します。自動検査はアクセシビリティの完全な保証ではありません。実機のSafari、Firefox、読み上げ、キーボードだけの長時間利用も必要に応じて手動確認してください。

外部リンクの確認は明示して行います。接続先側の制約や混雑による失敗は、404によるリンク切れと区別してください。

~~~sh
python -B tests/check_external.py --json /tmp/hajimu-external-links.json
~~~

data-hajimu-example で実行を明示した、信頼できるコード例は実際のはじむ v1.6.0 で確認できます。例は個別の一時フォルダーで実行されますが、OSのサンドボックスではありません。閲覧者から投稿された任意コードやネット処理の例をこのテストに追加しないでください。

~~~sh
python -B tests/check_examples.py --hajimu-bin /path/to/hajimu
# v1.7.0も別途検証する場合（版の一致が必要）
python -B tests/check_examples.py --hajimu-bin /path/to/hajimu-1.7.0 --expected-version 1.7.0
~~~

GitHub ActionsのCIはHTML/CSS、内部リンク、旧アンカー・公開メタデータ、検索データの再生成差分、Chromium操作、WCAG自動検査を検証します。既存の秘密情報スキャンも維持しています。公開サイトを直接書き換えるテストはありません。

## 配信

既存の GitHub Pages のルート配信設定と公開URLを維持します。新規ホスティングへの移行やドメイン変更はこの検証手順には含まれていません。公開時はCIの成功を確認し、公開後に主要ページと旧アンカーを実際のURLで確認してください。

## ライセンスと改善提案

従来の本リポジトリの方針では、本体と同じライセンスの下でドキュメントを公開しています。[はじむ本体の LICENSE](https://github.com/ReoShiozawa/hajimu/blob/main/LICENSE) を参照してください。

- 言語や処理系の不具合：[本体 Issues](https://github.com/ReoShiozawa/hajimu/issues)
- 文書の訂正・リンク切れ：[ドキュメント Issues](https://github.com/ReoShiozawa/hajimu-document/issues)
