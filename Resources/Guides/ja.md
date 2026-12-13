# MDLito

⌘Oを押すか、MDLitoのアイコンにファイルをドラッグしてください。 ファイルは閲覧モードで開きます。単語をダブルクリックすると編集できます。

**MDLito → 言語** · **… → 言語** · macOSに合わせる

**MDLito → 設定… → 言語**  (`⌘,`)

## Markdownのデフォルトのアプリに設定…

先にMDLitoを「アプリケーション」に移動してください。macOSで確認を求められる場合があります。

**MDLito → Markdownのデフォルトのアプリに設定…**

Finderで.mdファイルを選択して⌘Iを押します。「このアプリケーションで開く」でMDLitoを選択し、「すべてを変更」をクリックします。

## 閲覧 / 編集

| 編集 | ⌘ |
| --- | --- |
| ファイルを開く | ⌘O |
| 閲覧 | ⌘1 |
| 編集 | ⌘2 |
| テキストとプレビュー | ⌘3 |
| 閲覧と編集を切り替える | ⌘E |
| 目次 | ⇧⌘O |
| 検索 | ⌘F |
| 次を検索 | ⌘G |
| 文字を拡大 | ⌘+ |
| 文字を縮小 | ⌘− |
| 元のサイズ | ⌘0 |
| 保存 | ⌘S |
| 別名で保存… | ⇧⌘S |
| Telegramの新規投稿 | ⇧⌘N |
| 太字 | ⌘B |
| 斜体 | ⌘I |
| 下線 | ⌘U |
| リンク | ⌘K |
| 取り消す | ⌘Z |
| 整形済みテキストをコピー | ⇧⌘C |

仕切りをドラッグして列幅を変更できます。「…」メニューで文字サイズ、外観、言語を選べます。読了時間はマークアップを除き、毎分200語で計算します。

## Telegram

左側のMarkdownメニューで形式を選択します。投稿をコピーし、Telegram Desktopで⌘Vを押してペーストします。送信前に書式を確認し、画像は別途添付してください。

| 書類の形式 | Markdown | 文字（空白込み） |
| --- | --- | ---: |
| Telegramの投稿 | `.tg.md` | 4096 |
| メディアのキャプション | `.caption.md` | 1024 |
| Telegramの記事 | `.article.md` | 32768 |

> `**太字**` · `_斜体_` · `<u>下線</u>` · `||ネタバレ||`

コピーボタンの横の矢印から、ボット用のHTMLまたはMarkdownV2を書き出せます。記事ではRich Markdownのソースをコピーできます。MDLitoからメッセージを送信することはありません。

**Rich Markdown** → `rich_message.markdown`

## ファイル

⌘SでUTF-8形式で保存します。書類と同じフォルダまたはサブフォルダにある16 MB未満の画像には相対パスを使います。外部の画像は自動で読み込みません。

PNG · JPEG · GIF · WebP

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
