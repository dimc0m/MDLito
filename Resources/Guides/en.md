# MDLito

Press **⌘O** or drag a Markdown file onto the MDLito icon. It opens in reading mode. Double-click a word to start editing.

To change the interface language, choose **MDLito → Language** or **… → Language**. MDLito follows your macOS language preferences by default. Switching languages leaves your text intact.

**MDLito → Settings… → Language**  (`⌘,`)

## Set as Default for Markdown…

Move MDLito to Applications and open it there. Choose **MDLito → Set as Default for Markdown…** and confirm. If a file still opens in the previous app, try this. Select an .md file in Finder and press ⌘I. Under Open with, select MDLito and click Change All.

## Read / Edit

| Edit | ⌘ |
| --- | --- |
| Read | ⌘1 |
| Edit | ⌘2 |
| Text and Preview | ⌘3 |
| Toggle Reading and Editing | ⌘E |
| Outline | ⇧⌘O |
| Find | ⌘F |
| Find Next | ⌘G |
| Larger Text | ⌘+ |
| Smaller Text | ⌘− |
| Save | ⌘S |
| Save As… | ⇧⌘S |
| New Telegram Post | ⇧⌘N |
| Bold | ⌘B |
| Italic | ⌘I |
| Underline | ⌘U |
| Link | ⌘K |
| Undo | ⌘Z |

Drag the divider to resize the columns. Use **…** to adjust the font, column width, spell checking and theme. Counts refer to rendered text. The count with spaces includes line breaks. A single emoji may contain multiple Unicode characters. Reading time assumes 200 words per minute.

## Telegram

Select a format in the Markdown menu on the left. The file stays editable as Markdown. MDLito also recognises the endings `.tg.md`, `.caption.md` and `.article.md` when reopening files.

**Telegram post** has a target of 4,096 characters. **Media caption** uses the standard limit of 1,024. Choose **Copy**, then paste with **⌘V** in Telegram Desktop. Check formatting before sending. Some clients may paste plain text. Attach images separately.

> Try `**bold**`, `_italics_`, `<u>underline</u>` and `||spoiler||`. Click a spoiler in the preview to reveal it.

For bots, open the arrow next to **Copy** and choose **HTML** or **MarkdownV2**. MDLito escapes special characters. Bot export preserves dynamic dates and collapsible quotes. Pasting may turn dates into text and collapsible quotes into regular quotes.

**Telegram article** previews headings, lists and tables. The 32,768-character estimate comes from the Bot API. Rich Markdown copies the source for `rich_message.markdown`. Check formatting and attachments in Telegram before publishing. The preview does not validate every markup or media restriction.

MDLito does not send messages or need a Telegram login or token.

## File

Press **⌘S** to save as UTF-8. Use relative paths for PNG, JPEG, GIF and WebP files under 16 MB in the document’s folder or its subfolders. Remote images appear as links and are never fetched automatically.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
