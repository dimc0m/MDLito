# MDLito

⌘O를 누르거나 파일을 MDLito 아이콘으로 드래그하세요. 파일은 읽기 모드로 열립니다. 단어를 이중 클릭하면 편집할 수 있습니다.

**MDLito → 언어** · **… → 언어** · macOS 언어 사용

**MDLito → 설정… → 언어**  (`⌘,`)

## Markdown 기본 앱으로 설정…

먼저 MDLito를 응용 프로그램 폴더로 옮기세요. macOS에서 확인을 요청할 수 있습니다.

**MDLito → Markdown 기본 앱으로 설정…**

Finder에서 .md 파일을 선택하고 ⌘I를 누르세요. ‘다음으로 열기’에서 MDLito를 선택한 다음 ‘모두 변경’을 클릭하세요.

## 읽기 / 편집

| 편집 | ⌘ |
| --- | --- |
| 파일 열기 | ⌘O |
| 읽기 | ⌘1 |
| 편집 | ⌘2 |
| 텍스트 및 미리보기 | ⌘3 |
| 읽기와 편집 전환 | ⌘E |
| 목차 | ⇧⌘O |
| 찾기 | ⌘F |
| 다음 찾기 | ⌘G |
| 텍스트 확대 | ⌘+ |
| 텍스트 축소 | ⌘− |
| 원래 크기 | ⌘0 |
| 저장 | ⌘S |
| 다른 이름으로 저장… | ⇧⌘S |
| 새 Telegram 게시물 | ⇧⌘N |
| 볼드체 | ⌘B |
| 이탤릭체 | ⌘I |
| 밑줄 | ⌘U |
| 링크 | ⌘K |
| 실행 취소 | ⌘Z |
| 서식이 적용된 텍스트 복사 | ⇧⌘C |

구분선을 드래그하여 열 너비를 조절하세요. ‘…’ 메뉴에서 텍스트 크기, 화면 모드, 언어를 선택하세요. 읽기 시간은 마크업을 제외하고 분당 200단어로 계산합니다.

## Telegram

왼쪽 Markdown 메뉴에서 형식을 선택하세요. 게시물을 복사하고 Telegram Desktop에서 ⌘V로 붙여넣으세요. 보내기 전에 서식을 확인하고 이미지를 따로 첨부하세요.

| 문서 형식 | Markdown | 자(공백 포함) |
| --- | --- | ---: |
| Telegram 게시물 | `.tg.md` | 4096 |
| 미디어 캡션 | `.caption.md` | 1024 |
| Telegram 장문 글 | `.article.md` | 32768 |

> `**볼드체**` · `_이탤릭체_` · `<u>밑줄</u>` · `||스포일러||`

복사 버튼 옆 화살표로 봇용 HTML 또는 MarkdownV2를 내보낼 수 있습니다. 장문 글에서는 Rich Markdown 원문을 복사합니다. MDLito는 메시지를 보내지 않습니다.

**Rich Markdown** → `rich_message.markdown`

## 파일

⌘S로 UTF-8 형식으로 저장하세요. 문서 폴더나 하위 폴더에 있는 16MB 미만의 이미지에는 상대 경로를 사용하세요. 외부 이미지는 자동으로 불러오지 않습니다.

PNG · JPEG · GIF · WebP

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
