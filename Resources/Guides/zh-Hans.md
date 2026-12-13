# MDLito

按 ⌘O 或将文件拖到 MDLito 图标上。 文件默认以阅读模式打开。连按任意词语即可开始编辑。

**MDLito → 语言** · **… → 语言** · 跟随 macOS

**MDLito → 设置… → 语言**  (`⌘,`)

## 设为 Markdown 默认打开方式…

请先将 MDLito 移到“应用程序”文件夹。macOS 可能会要求你确认。

**MDLito → 设为 Markdown 默认打开方式…**

在“访达”中选择一个 .md 文件，按 ⌘I。在“打开方式”中选择 MDLito，然后点按“全部更改”。

## 阅读 / 编辑

| 编辑 | ⌘ |
| --- | --- |
| 打开文件 | ⌘O |
| 阅读 | ⌘1 |
| 编辑 | ⌘2 |
| 编辑与预览 | ⌘3 |
| 切换阅读和编辑模式 | ⌘E |
| 目录 | ⇧⌘O |
| 查找 | ⌘F |
| 查找下一个 | ⌘G |
| 放大文字 | ⌘+ |
| 缩小文字 | ⌘− |
| 原始大小 | ⌘0 |
| 存储 | ⌘S |
| 存储为… | ⇧⌘S |
| 新建 Telegram 帖子 | ⇧⌘N |
| 粗体 | ⌘B |
| 斜体 | ⌘I |
| 下划线 | ⌘U |
| 链接 | ⌘K |
| 撤销 | ⌘Z |
| 复制排版后的文本 | ⇧⌘C |

拖动分隔线可调整栏宽。在“…”菜单中可以更改文字大小、外观和语言。阅读时间按每分钟 200 词估算，忽略格式标记。

## Telegram

从左侧的 Markdown 菜单中选择格式。复制帖子后，在 Telegram Desktop 中按 ⌘V 粘贴。发送前请检查格式并单独添加图片。

| 文档格式 | Markdown | 字符（含空格） |
| --- | --- | ---: |
| Telegram 帖子 | `.tg.md` | 4096 |
| 媒体说明 | `.caption.md` | 1024 |
| Telegram 文章 | `.article.md` | 32768 |

> `**粗体**` · `_斜体_` · `<u>下划线</u>` · `||剧透||`

点按复制按钮旁的箭头，选择 HTML 或 MarkdownV2 以供机器人使用。文章模式下，Rich Markdown 会复制源文本。MDLito 不会发送消息。

**Rich Markdown** → `rich_message.markdown`

## 文件

按 ⌘S 以 UTF-8 编码存储文档。文档所在文件夹及其子文件夹中小于 16 MB 的图像可使用相对路径。不会自动下载远程图像。

PNG · JPEG · GIF · WebP

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
