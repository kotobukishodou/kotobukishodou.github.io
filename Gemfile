source "https://rubygems.org"

# Ruby 4.0で削除されたtainted?を使うLiquid 4.0.3を避けるため、Liquid 4.0.4を含む版を指定
gem "github-pages", "~> 233", group: :jekyll_plugins
gem "bigdecimal"
gem "ostruct"

# Ruby 3.4以降でdefault gemから外れたため明示的に追加
gem "csv"
gem "base64"
gem "logger"

# Ruby 3.0以降で標準ライブラリから外れたため明示的に追加（Jekyllのserveが要求）
gem "webrick"

# Windows環境での実行に必要
gem "tzinfo-data", platforms: [:mingw, :mswin, :x64_mingw, :jruby]
