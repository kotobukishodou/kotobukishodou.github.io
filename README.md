# 寿書道教室 公式サイト

大阪府門真市の寿書道教室の公式サイトです。GitHub Pages で公開しています。

## 構成

```
.
├── index.html              # トップページ
├── pages/
│   ├── instructor.html     # 講師紹介
│   ├── schedule.html       # 稽古日
│   └── access.html         # アクセス（Googleマップ）
├── blog/
│   └── index.html          # ブログ一覧（記事は自動で並ぶ）
├── _blog/                  # ブログ記事のHTMLを入れるフォルダ
├── _data/
│   └── schedule.yml        # 毎月の稽古日（ここだけ書き換える）
├── _includes/
│   ├── header.html         # 共通ヘッダー
│   └── footer.html         # 共通フッター
├── _layouts/
│   ├── default.html        # 共通レイアウト
│   ├── page.html           # 通常ページ用レイアウト
│   └── post.html           # ブログ記事用レイアウト
├── templates/
│   └── blog-post.html      # ブログ記事の雛形
├── assets/
│   ├── css/
│   │   └── style.css       # 共通スタイル
│   ├── js/
│   │   └── main.js         # 共通スクリプト
│   └── images/             # 画像（favicon.svg含む）
├── Gemfile                 # Jekyll（github-pages）の依存関係
├── _config.yml             # Jekyll設定
└── .gitignore              # 生成物（_site等）の除外設定
```

ヘッダーとフッターは `_includes/header.html` と `_includes/footer.html` を全ページで使い回します。

## ブログ記事の追加

1. `templates/blog-post.html` を `_blog/` フォルダへコピーします。
2. ファイル名を `2026-12-20-exhibition.html` のように、日付と半角英数字の名前へ変更します。
3. 先頭の `title`（題名）、`date`（日付）、`description`（概要）、`category`（カテゴリー）と、本文のHTMLを書き換えます。
4. コミットしてマージすると、Jekyllが記事ページを自動生成し、ブログ一覧とトップページにも自動で表示されます。

記事本文には、ヘッダー・フッターや `<html>` タグは不要です。本文のHTMLだけを書いてください。

## 稽古日の更新

毎月 `_data/schedule.yml` の `month` と `dates` だけを書き換えます。稽古は毎月第1～第3月曜日・土曜日の14:00〜20:00です。

## ローカルでの確認

初回だけ依存関係をインストールします。

```bat
bundle install
```

ローカルサーバーを起動し、ブラウザで `http://localhost:4000` を開きます。

```bat
bundle exec jekyll serve --host 0.0.0.0
```

生成物 `_site/` はコミットしません（`.gitignore` で除外済み）。

ローカルのRuby 4.0では、旧Liquidが呼ぶ削除済みの `tainted?` / `untaint` を `_plugins/ruby4_compat.rb` で補います。github-pages gemがsafe modeを強制して `_plugins` を読み込まないため、このファイルは `Gemfile` から読み込みます。GitHub Pages側のビルドには影響しません。

## 運用

- 変更は開発者（Nisigma）が内容ごとにブランチを切ってコミットします。
- プルリクエストの作成とマージは kotobukishodou アカウントで行います。
