source "https://rubygems.org"

gem "github-pages", group: :jekyll_plugins
gem "bigdecimal"
gem "ostruct"

# Ruby 3.4以降でdefault gemから外れたため明示的に追加
gem "csv"
gem "base64"
gem "logger"

# Ruby 3.0以降で標準ライブラリから外れたため明示的に追加（Jekyll 3.9のserveが要求）
gem "webrick"

# Windows環境での実行に必要
gem "tzinfo-data", platforms: [:mingw, :mswin, :x64_mingw, :jruby]

# github-pages gemはsafe modeを強制し_pluginsを読み込まないため、
# ローカル実行時にBundler経由でRuby 4.0互換コードを読み込む。
require_relative "_plugins/ruby4_compat"
