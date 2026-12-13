# MDLito

[Русский](README.ru.md) · [All 22 languages](docs/languages.md) · [User guide](Resources/Guides/en.md)

**A lightweight Markdown reader and editor for Mac, with a separate mode for Telegram.**

Open a .md file from Finder. Headings, lists and tables are ready to read. Spot a typo? Double-click a word and fix it in the same window.

**[Download for Mac](https://github.com/dimc0m/MDLito/releases/latest/download/MDLito-Mac.zip)** · Apple silicon · macOS 14 or later · Works offline

![MDLito in reading mode with a formatted table and reading time](docs/images/en-markdown.png)

## Download

1. In **Releases**, choose [**MDLito-Mac.zip**](https://github.com/dimc0m/MDLito/releases/latest/download/MDLito-Mac.zip). For the corresponding source, choose [**MDLito-GitHub.zip**](https://github.com/dimc0m/MDLito/releases/latest/download/MDLito-GitHub.zip) under the same release.
2. Unzip the download and drag **MDLito** into **Applications**.
3. To open .md files with a double-click in Finder, choose **MDLito → Set as Default for Markdown…** and confirm.

### First launch

This build is locally signed. It has no Developer ID signature or Apple notarization. macOS may say that Apple cannot verify the app. If you trust the download and have checked its SHA-256 against the release, open **System Settings → Privacy & Security** after the first launch attempt. Use **Open Anyway** for MDLito if offered. If macOS reports damage or malware, stop. [Apple’s guide](https://support.apple.com/en-us/102445).

## Read, edit or work side by side

- **⌘1** opens the reading view. Jump between headings with **⇧⌘O**.
- **⌘2** shows the Markdown source. **⌘3** puts the live preview beside it.
- The toolbar counts characters with and without spaces in the formatted text. Reading time is an estimate based on 200 words per minute.
- Press **⌘,** to choose your language. The app follows macOS by default.

## Write for Telegram

Press **⇧⌘N** to draft a post. Switch to a caption to see the shorter character limit. Copy the text into Telegram Desktop and check the formatting before sending. Some clients may paste plain text. Attach media separately.

![A Telegram post in MDLito with source and preview side by side](docs/images/en-telegram.png)

For bots, copy HTML or MarkdownV2. Article mode previews basic formatting and copies Rich Markdown. MDLito does not connect to your Telegram account or send messages. It is an independent app.

## Files and privacy

Open and save UTF-8 Markdown files on your Mac. Your documents stay where you put them. MDLito works without an account and does not upload documents. Remote images appear as links and are not fetched automatically. See the [guide](Resources/Guides/en.md) for image support, shortcuts and format limits.

## Build

On a Mac with Xcode Command Line Tools and Python 3, run these commands from the repository root.

```sh
zsh ./build.command
zsh ./Tests/run.command
```

The first command builds `build/MDLito.app` for the current architecture. The second rebuilds it and runs the native and WebKit tests. Node.js is optional for additional parser tests. The app uses Swift, AppKit, WebKit and a bundled copy of Marked. The build downloads no dependencies.

## License

Copyright © 2026 MDLito contributors. MDLito is free software under the [GNU General Public License, version 3 only](LICENSE) (`GPL-3.0-only`), without warranty to the extent permitted by law. If you distribute a modified version, identify your changes, keep the license and notices, and provide recipients with the corresponding source under GPLv3. Private edits can remain private.

[Contributing](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [Notices](Resources/NOTICE.md) · [Marked (MIT)](Resources/Marked-LICENSE.md)
