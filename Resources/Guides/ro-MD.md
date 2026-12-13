# MDLito

Apasă ⌘O sau trage fișierul pe pictograma MDLito. Fișierul se deschide în modul de citire. Fă dublu clic pe un cuvânt pentru a începe editarea.

**MDLito → Limbă** · **… → Limbă** · Ca în macOS

**MDLito → Configurări… → Limbă**  (`⌘,`)

## Folosește implicit pentru Markdown…

Mai întâi mută MDLito în Aplicații. macOS îți poate cere confirmarea.

**MDLito → Folosește implicit pentru Markdown…**

Selectează un fișier .md în Finder și apasă ⌘I. La „Deschide cu”, alege MDLito și apasă „Schimbă tot”.

## Citire / Editare

| Editare | ⌘ |
| --- | --- |
| Deschide fișierul | ⌘O |
| Citire | ⌘1 |
| Editare | ⌘2 |
| Text și previzualizare | ⌘3 |
| Comută între citire și editare | ⌘E |
| Cuprins | ⇧⌘O |
| Caută | ⌘F |
| Caută următoarea apariție | ⌘G |
| Mărește textul | ⌘+ |
| Micșorează textul | ⌘− |
| Dimensiune inițială | ⌘0 |
| Salvează | ⌘S |
| Salvează ca… | ⇧⌘S |
| Postare nouă pe Telegram | ⇧⌘N |
| Aldin | ⌘B |
| Cursiv | ⌘I |
| Subliniat | ⌘U |
| Link | ⌘K |
| Anulează acțiunea | ⌘Z |
| Copiază textul formatat | ⇧⌘C |

Trage separatorul pentru a regla lățimea coloanelor. În meniul „…” poți schimba dimensiunea textului, tema și limba. Timpul de citire se estimează la 200 de cuvinte pe minut, fără marcaje.

## Telegram

Alege formatul în meniul Markdown din stânga. Copiază textul și lipește-l în Telegram Desktop cu ⌘V. Verifică formatarea și atașează imaginile separat.

| Formatul documentului | Markdown | cu spații |
| --- | --- | ---: |
| Postare pe Telegram | `.tg.md` | 4096 |
| Descriere foto sau video | `.caption.md` | 1024 |
| Articol pe Telegram | `.article.md` | 32768 |

> `**Aldin**` · `_Cursiv_` · `<u>Subliniat</u>` · `||Spoiler||`

Săgeata de lângă butonul de copiere permite exportul pentru boți în HTML sau MarkdownV2. Pentru articole, Rich Markdown copiază sursa. MDLito nu trimite mesaje.

**Rich Markdown** → `rich_message.markdown`

## Fișier

Salvează în UTF-8 cu ⌘S. Pentru imaginile sub 16 MB din dosarul documentului sau din subdosare, folosește căi relative. Imaginile de pe internet nu sunt descărcate automat.

PNG · JPEG · GIF · WebP

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
