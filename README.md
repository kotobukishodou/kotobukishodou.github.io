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

## 運用

- 変更は開発者（Nisigma）が内容ごとにブランチを切ってコミットします。
- プルリクエストの作成とマージは kotobukishodou アカウントで行います。
