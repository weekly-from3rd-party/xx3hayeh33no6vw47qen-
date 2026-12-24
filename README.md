# 教養の麓-生物 公開サイト（ハリボテ版）

GitHub Pages で公開している静的サイト（読む人の限定はなし。PDFは透かし入りの配る版だけを置く）。
`_headers` は Cloudflare 用の名残で、GitHub Pages では効かない。

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | 本棚（16冊を3段で表示） |
| `book.html` | 各冊のページ（`book.html#ch01` 〜 `#ch16`） |
| `about.html` | このサイトについて・利用ルール・問い合わせ |
| `references.html` | 参考文献（書籍と、冊ごとの論文・報告書） |
| `404.html` | 見つからないとき |
| `assets/books.js` | **本のデータ**。題名・目次・表紙・PDFはここだけ直せばよい |
| `assets/site.js` | 共通のヘッダー・フッター、執筆者名・問い合わせ先（`SITE`）、メニュー（`NAV`） |
| `assets/style.css` | 共通のデザイン |
| `covers/` | 表紙画像 |
| `pdf/` | 配る版のPDF |
| `_headers` | 検索・AIに載せない指示、他サイトへの埋め込み禁止 |
| `robots.txt` | 収集ロボットのお断り |

## よくある変更

- **表紙・PDFを入れる**：`covers/` `pdf/` に置き、`assets/books.js` の `cover` `pdf` を書き換える
- **執筆者名・問い合わせ先・トップの紹介文**：`assets/site.js` の `SITE`（`intro` が紹介文、`notice` が注意書き）
- **ページを増やす**：`about.html` を複製して中身を書き換え、`assets/site.js` の `NAV` に1行足す

## 公開

main ブランチに push すると GitHub Pages に反映される。
