# MDLito

Drücke **⌘O** oder ziehe eine Markdown-Datei auf das MDLito-Symbol. Die Datei öffnet sich im Lesemodus. Doppelklicke auf ein Wort, um den Text zu bearbeiten.

Unter **MDLito → Sprache** oder **… → Sprache** kannst du die Sprache der Oberfläche wechseln. Standardmäßig folgt MDLito der macOS-Einstellung. Der Inhalt deiner Dokumente bleibt unverändert.

**MDLito → Einstellungen… → Sprache**  (`⌘,`)

## Als Standard für Markdown festlegen…

Verschiebe MDLito in den Ordner „Programme“ und öffne es dort. Wähle **MDLito → Als Standard für Markdown festlegen…** und bestätige die Änderung. Falls noch die bisherige App geöffnet wird, hilft folgender Schritt. Wähle im Finder eine .md-Datei und drücke ⌘I. Wähle unter „Öffnen mit“ MDLito und klicke auf „Alle ändern“.

## Lesen / Bearbeiten

| Bearbeiten | ⌘ |
| --- | --- |
| Lesen | ⌘1 |
| Bearbeiten | ⌘2 |
| Text und Vorschau | ⌘3 |
| Lesen und Bearbeiten umschalten | ⌘E |
| Gliederung | ⇧⌘O |
| Suchen | ⌘F |
| Weitersuchen | ⌘G |
| Schrift vergrößern | ⌘+ |
| Schrift verkleinern | ⌘− |
| Sichern | ⌘S |
| Sichern unter… | ⇧⌘S |
| Neuer Telegram-Beitrag | ⇧⌘N |
| Fett | ⌘B |
| Kursiv | ⌘I |
| Unterstrichen | ⌘U |
| Link | ⌘K |
| Widerrufen | ⌘Z |

Ziehe die Trennlinie, um die Spaltenbreite zu ändern. Unter **…** findest du Schriftart, Spaltenbreite, Rechtschreibprüfung und Erscheinungsbild. Die Zähler beziehen sich auf den angezeigten Text. Leerzeichen schließen Zeilenumbrüche ein. Ein Emoji kann aus mehreren Unicode-Zeichen bestehen. Die Lesezeit basiert auf 200 Wörtern pro Minute.

## Telegram

Wähle links im Markdown-Menü das Format. Die Datei bleibt als Markdown bearbeitbar. Beim erneuten Öffnen erkennt MDLito die Endungen `.tg.md`, `.caption.md` und `.article.md`.

Für **Telegram-Beitrag** gelten 4.096 Zeichen als Richtwert, für **Medienbeschriftung** 1.024 Zeichen. Klicke auf **Kopieren** und füge den Text in Telegram Desktop mit **⌘V** ein. Prüfe vor dem Senden die Formatierung. Manche Clients übernehmen nur den reinen Text. Hänge Bilder separat an.

> Probiere `**fett**`, `_kursiv_`, `<u>unterstrichen</u>` und `||Spoiler||` aus. Klicke in der Vorschau auf den verdeckten Text, um ihn zu lesen.

Für Bots wählst du über den Pfeil neben **Kopieren** entweder **HTML** oder **MarkdownV2**. MDLito maskiert Sonderzeichen. Der Bot-Export erhält dynamische Datumsangaben und einklappbare Zitate. Beim Einfügen erscheint das Datum als Text und Zitate lassen sich eventuell nicht mehr einklappen.

**Telegram-Artikel** zeigt Überschriften, Listen und Tabellen. Der Richtwert von 32.768 Zeichen stammt aus der Bot API. Rich Markdown kopiert den Quelltext für `rich_message.markdown`. Prüfe Formatierung und Anhänge in Telegram. Die Vorschau berücksichtigt nicht alle Einschränkungen für Formatierung und Medien.

MDLito verschickt keine Nachrichten und benötigt weder ein Telegram-Konto noch einen Token.

## Ablage

Mit **⌘S** speicherst du in UTF-8. Verwende relative Pfade für PNG-, JPEG-, GIF- und WebP-Bilder unter 16 MB im Dokumentordner oder seinen Unterordnern. Externe Bilder erscheinen als Links und werden nicht automatisch geladen.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
