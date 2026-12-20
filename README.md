# 寿書道教室 公式サイト

大阪府門真市の寿書道教室の公式サイトです。GitHub Pages で公開しています。

## 構成

```
.
├── index.html              # トップページ
├── pages/
│   ├── instructor.html     # 講師紹介
│   ├── schedule.html       # 稽古日
│   ├── access.html         # アクセス（Googleマップ）
│   ├── trial.html          # 体験・見学（申し込みフォーム）
│   ├── contact.html        # お問い合わせ
│   └── privacy.html        # プライバシーポリシー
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
│       └── ogp/            # OGP画像（ogp.png／編集用ogp.xcf）
├── Gemfile                 # Jekyll（github-pages）の依存関係
├── _config.yml             # Jekyll設定
└── .gitignore              # 生成物（_site等）の除外設定
```

ヘッダーとフッターは `_includes/header.html` と `_includes/footer.html` を全ページで使い回します。

公開URLは `.html` で終わらない形式です。

- トップ：`/`
- 講師紹介：`/instructor/`
- 稽古日：`/schedule/`
- ブログ：`/blog/`（記事は `/blog/記事名/`）
- アクセス：`/access/`
- 体験・見学：`/trial/`
- お問い合わせ：`/contact/`
- プライバシーポリシー：`/privacy/`

旧URL（`/pages/schedule.html` など）へアクセスした場合は、新しいURLへリダイレクトします。

## ブログ記事の追加

1. `templates/blog-post.html` を `_blog/` フォルダへコピーします。
2. ファイル名を `2026-12-20-exhibition.html` のように、日付と半角英数字の名前へ変更します。
3. 先頭の `title`（題名）、`date`（日付）、`description`（概要）、`category`（カテゴリー）と、本文のHTMLを書き換えます。
4. コミットしてマージすると、Jekyllが記事ページを自動生成し、ブログ一覧とトップページにも自動で表示されます。

記事本文には、ヘッダー・フッターや `<html>` タグは不要です。本文のHTMLだけを書いてください。

## OGP画像

OGP画像は `assets/images/ogp/` に置きます。すべて1200×630で、編集用のGIMPファイル（同名の `.xcf`）も同じフォルダーに置きます。

- トップ：`ogp.png`
- 講師紹介：`instructor.png`
- 稽古日：`schedule.png`
- ブログ：`blog.png`
- アクセス：`access.png`
- お問い合わせ：`contact.png`
- プライバシーポリシー：`privacy.png`

ページごとに別のOGP画像を使う場合は、画像を同じフォルダーへ置き、Front Matterに次のように書きます。

```yaml
ogp_image: /assets/images/ogp/記事名.png
```

## 画像の追加

画像ファイルは `assets/images/` に置きます。ファイル名は半角英数字とハイフンで付けます（例：`classroom-2026.jpg`）。

WebPとJPG（またはPNG）の両方がある場合は、同じ名前で置きます。

```text
assets/images/classroom-2026.webp
assets/images/classroom-2026.jpg
```

ページやブログ記事の本文では、画像タグを直接書きます。`srcset` と `src` のファイル名、`alt` を実際の画像に合わせて変更してください。WebPに対応したブラウザではWebP、それ以外ではJPG／PNGが表示されます。

```html
<figure class="content-image">
  <picture>
    <source srcset="{{ '/assets/images/classroom-2026.webp' | relative_url }}" type="image/webp">
    <img src="{{ '/assets/images/classroom-2026.jpg' | relative_url }}" alt="稽古の様子" width="1200" height="800" loading="lazy" decoding="async">
  </picture>
  <figcaption>稽古の様子</figcaption>
</figure>
```

- PNGを使う場合は、`src` の拡張子を `.png` にします。
- JPG／PNGだけ、またはWebPだけの場合は、使わない側のタグを消します。WebPだけの場合は `<source>` を消し、`<img src="...webp">` にします。
- `alt` には画像の内容を表す代替テキストを書きます。
- `width` / `height` は画像の実際のピクセル数です。省略もできますが、指定すると表示時のずれを防げます。
- `figcaption` は省略できます。
- 小さく表示する場合は、`class="content-image content-image--small"`（最大480px）または `class="content-image content-image--medium"`（最大720px）にします。
- ページ上部で最初に見せる画像だけ、`loading="lazy"` を `loading="eager"` にします。

ブログ記事用テンプレート `templates/blog-post.html` にも、コメントアウトした画像タグの見本を入れています。

## お問い合わせフォーム

お問い合わせページのフォームは、GASウェブアプリへ送信し、スプレッドシートへの保存とAdmin専用LINEへの通知を行います。GAS側のコードと設定手順は、別リポジトリ `kotobukishodou/GAS` の `contact-form/` にあります。

GASをデプロイしたら、末尾が `/exec` のウェブアプリURLを `_config.yml` の `contact_form_endpoint` へ設定してください。未設定の間は、フォームを送信できません。

## 体験・見学フォーム

体験・見学ページのフォームは、体験申し込み専用のGASウェブアプリ（trial-form）へ送信します。項目は名前、高校生以上か未満か、電話番号、希望日です。希望日はチェックボックスの選択式で複数選べます。選択肢は `_data/schedule.yml` の今日以降の稽古日から自動で作り、「折り返し電話で決める（希望日を選ばない）」も選べます（希望日と同時には選べません）。

送信データ（JSON）は `name`、`ageGroup`、`phone`、`dateMethod`、`preferredDates`（`YYYY-MM-DD` の配列、折り返し電話で決める場合は空の配列）、`note`（備考、任意、最大1,000文字）、`website`（ハニーポット）、`startedAt` です。

GASをデプロイしたら、末尾が `/exec` のウェブアプリURLを `_config.yml` の `trial_form_endpoint` へ設定してください。未設定の間は、フォームを送信できません。

## 稽古日の更新

`_data/schedule.yml` の `years` に、当月・翌月・翌々月の3か月分を入力できます。`year`、`month`、`dates` には数字だけを書いてください。曜日は稽古日ページで自動表示されます。通常の時間は一番上の `time` です。日ごとに時間を変える場合は、次のように書きます。

```yaml
dates:
    - day: 5
      time: "15:00〜18:00"
    - 7
```

時間を変えない日は数字だけを書いてください。その日は一番上の `time` が表示されます。

まだ決まっていない月は、`dates: []` のままにしてください。その月は稽古日ページに表示されません。月末に翌々月の稽古日が決まったら、その月の `dates` へ日を数字で追加します。月が替わったら、一番上の月を削除し、一番下に新しい月を `dates: []` で追加してください。新しい年になる場合は、`years` の下に年を追加して、その年の `months` の下へ月を書きます。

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
