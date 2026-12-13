#!/bin/zsh
set -euo pipefail
cd -P "$(dirname "$0")/.."
zsh ./build.command
testapp=build/Unit.app/Contents
mkdir -p "$testapp/MacOS"
cp Info.plist "$testapp/Info.plist"
mkdir -p "$testapp/Resources"
cp -R build/MDLito.app/Contents/Resources/. "$testapp/Resources/"
swiftc -swift-version 5 -D LITO_TEST -module-cache-path "$PWD/build/cache" Sources/*.swift Tests/Native.swift -o "$testapp/MacOS/MDLito"
"$testapp/MacOS/MDLito"
mkdir -p build/MenuUnit
cp build/MDLito.app/Contents/Resources/{Locales,LanguageMenus}.json build/MenuUnit/
swiftc -swift-version 5 -D LITO_TEST -module-cache-path "$PWD/build/cache" Sources/*.swift Tests/Menus.swift -o build/MenuUnit/TestMenus
build/MenuUnit/TestMenus
clang -framework WebKit -framework AppKit -fobjc-arc -Wno-deprecated-declarations Tests/WebKit.m -o build/webkit
./build/webkit Tests/interaction.js
for width in 630 740 810 995; do
    ./build/webkit Tests/locales.js "$width" 365
done
if command -v node > /dev/null; then node Tests/engine.cjs; fi
