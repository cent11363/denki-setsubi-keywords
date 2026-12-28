# 電気設備キーワード図解

技術士第二次試験（電気電子部門・選択科目「電気設備」）のキーワードを、動く図解と建築電気設備の設計・施工管理の視点で学ぶWebページです。

公開ページ：https://cent11363.github.io/denki-setsubi-keywords/

- 199件の掲載キーワード（電気設備の全年度＋必須科目Ⅰ）を123項目に統合
- 全項目に図解つき。条件を変えて試せる図を含む
- 検索、年度・分野・学習状況の絞り込み、習得記録（端末内に保存）
- PC、iPad 11インチ（縦・横）、iPhone 15 Pro Max に対応

## 構成

ビルド不要の静的サイトです。`index.html` をブラウザで開くと動きます。

| ファイル | 内容 |
|---|---|
| `js/sources.js` | 年度別の掲載キーワードと項目の対応表 |
| `js/data-1.js`〜`data-4.js` | 解説文 |
| `js/diagrams.js`、`js/diagrams-2.js` | SVG図解 |
| `js/app.js`、`css/style.css` | 画面 |

確認用コマンド：`node tools/check.js`（データの整合）、`node tools/render-check.js`（図解の全状態）

## 出典と注意

キーワードの選定は [KmKmの学習支援サイト](https://kmkm-study.com/home/pe/pe-hikkishiken/pe-keyword-denkidenshi/) の一覧を参照しました。解説と図解は独自に作成しています。法令・基準の数値は2026年12月時点の整理です。最新の内容は原典で確認してください。
