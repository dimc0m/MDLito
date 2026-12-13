# MDLito

⌘O tuşlarına bas veya dosyayı MDLito simgesine sürükle. Dosya okuma modunda açılır. Düzenlemeye başlamak için bir sözcüğü çift tıkla.

**MDLito → Dil** · **… → Dil** · macOS dilini kullan

**MDLito → Ayarlar… → Dil**  (`⌘,`)

## Markdown için Saptanmış Yap…

Önce MDLito’yu Uygulamalar’a taşı. macOS onay isteyebilir.

**MDLito → Markdown için Saptanmış Yap…**

Finder’da bir .md dosyası seç ve ⌘I tuşlarına bas. “Birlikte aç” bölümünde MDLito’yu seç ve “Tümünü Değiştir”i tıkla.

## Okuma / Düzenleme

| Düzen | ⌘ |
| --- | --- |
| Dosya aç | ⌘O |
| Okuma | ⌘1 |
| Düzenleme | ⌘2 |
| Metin ve önizleme | ⌘3 |
| Okuma ve düzenleme arasında geçiş yap | ⌘E |
| İçindekiler | ⇧⌘O |
| Bul | ⌘F |
| Sonrakini Bul | ⌘G |
| Metni büyüt | ⌘+ |
| Metni küçült | ⌘− |
| Özgün boyut | ⌘0 |
| Kaydet | ⌘S |
| Farklı Kaydet… | ⇧⌘S |
| Yeni Telegram gönderisi | ⇧⌘N |
| Kalın | ⌘B |
| İtalik | ⌘I |
| Altı çizili | ⌘U |
| Bağlantı | ⌘K |
| Geri Al | ⌘Z |
| Biçimlendirilmiş Metni Kopyala | ⇧⌘C |

Sütunları ayarlamak için ayırıcıyı sürükle. Metin boyutunu, temayı ve dili “…” menüsünden seç. Okuma süresi, işaretleme hariç dakikada 200 sözcük üzerinden hesaplanır.

## Telegram

Soldaki Markdown menüsünden biçimi seç. Metni kopyala ve ⌘V ile Telegram Desktop’a yapıştır. Göndermeden önce biçimi denetle ve görselleri ayrıca ekle.

| Belge biçimi | Markdown | boşluklu |
| --- | --- | ---: |
| Telegram gönderisi | `.tg.md` | 4096 |
| Medya açıklaması | `.caption.md` | 1024 |
| Telegram makalesi | `.article.md` | 32768 |

> `**Kalın**` · `_İtalik_` · `<u>Altı çizili</u>` · `||Spoiler||`

Kopyala düğmesinin yanındaki okla bot için HTML veya MarkdownV2 biçiminde dışa aktar. Makalelerde Rich Markdown kaynak metni kopyalar. MDLito mesaj göndermez.

**Rich Markdown** → `rich_message.markdown`

## Dosya

⌘S ile UTF-8 olarak kaydet. Belge klasöründeki veya alt klasörlerindeki 16 MB’tan küçük görseller için göreli yollar kullan. Uzak görseller otomatik indirilmez.

PNG · JPEG · GIF · WebP

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
