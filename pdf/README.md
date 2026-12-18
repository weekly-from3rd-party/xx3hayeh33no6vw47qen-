# PDFの置き場所

- 透かし・背景を焼き込んだ「配る版」だけを置く
- `01.pdf` 〜 `16.pdf` のように章番号で置く
- 置いたら `assets/books.js` の該当する冊の `pdf: null` を `pdf: "pdf/01.pdf"` に書き換える
- Cloudflare Pages は1ファイル25MiBまで。超えるPDFは Cloudflare R2 に置き、そのURLを `pdf:` に書く
