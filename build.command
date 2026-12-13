#!/bin/zsh
set -euo pipefail
cd -P "$(dirname "$0")"
app="$PWD/build/MDLito.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" "$PWD/build/cache"
cp Info.plist "$app/Contents/"
cp LICENSE "$app/Contents/Resources/LICENSE.txt"
cp Resources/*.md Resources/Credits.rtf Resources/MDLito.icns "$app/Contents/Resources/"
python3 Tests/Bundle.py
plutil -lint "$app/Contents/Info.plist"
swiftc -swift-version 5 -target "$(uname -m)-apple-macosx14.0" -module-cache-path "$PWD/build/cache" -O -whole-module-optimization -o "$app/Contents/MacOS/MDLito" Sources/*.swift
codesign --force --sign - --identifier com.saptsov.MDLito "$app"
codesign --verify --strict --verbose "$app"
echo "$app"
