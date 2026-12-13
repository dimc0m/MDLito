# MDLito

Premi **⌘O** o trascina un file Markdown sull’icona di MDLito. Il documento si apre in modalità lettura. Fai doppio clic su una parola per modificare il testo.

Puoi cambiare la lingua dell’interfaccia in **MDLito → Lingua** o in **… → Lingua**. Per impostazione predefinita MDLito usa la lingua di macOS. Il testo dei documenti rimane invariato.

**MDLito → Impostazioni… → Lingua**  (`⌘,`)

## Usa come predefinita per Markdown…

Sposta MDLito in Applicazioni e aprilo da lì. Scegli **MDLito → Usa come predefinita per Markdown…** e conferma. Se il file si apre ancora nell’app precedente, prova questo metodo. Seleziona un file .md nel Finder e premi ⌘I. In «Apri con» scegli MDLito e fai clic su «Modifica tutto».

## Lettura / Modifica

| Modifica | ⌘ |
| --- | --- |
| Lettura | ⌘1 |
| Modifica | ⌘2 |
| Testo e anteprima | ⌘3 |
| Alterna lettura e modifica | ⌘E |
| Indice | ⇧⌘O |
| Trova | ⌘F |
| Trova successivo | ⌘G |
| Ingrandisci testo | ⌘+ |
| Riduci testo | ⌘− |
| Salva | ⌘S |
| Salva con nome… | ⇧⌘S |
| Nuovo post Telegram | ⇧⌘N |
| Grassetto | ⌘B |
| Corsivo | ⌘I |
| Sottolineato | ⌘U |
| Link | ⌘K |
| Annulla | ⌘Z |

Trascina il separatore per regolare le colonne. In **…** trovi il carattere, la larghezza della colonna, il controllo ortografico e il tema. I conteggi si riferiscono al testo visualizzato. Gli spazi comprendono le interruzioni di riga. Una singola emoji può contenere più caratteri Unicode. Il tempo di lettura si basa su 200 parole al minuto.

## Telegram

Scegli il formato nel menu Markdown a sinistra. Il file rimane modificabile in Markdown. Alla riapertura MDLito riconosce le estensioni `.tg.md`, `.caption.md` e `.article.md`.

Per **Post Telegram** il limite indicativo è di 4096 caratteri. Per **Didascalia dei media** si usa il limite standard di 1024. Fai clic su **Copia** e incolla in Telegram Desktop con **⌘V**. Controlla la formattazione prima dell’invio. Alcuni client incollano solo il testo semplice. Allega le immagini separatamente.

> Prova `**grassetto**`, `_corsivo_`, `<u>sottolineato</u>` e `||spoiler||`. Fai clic sul testo nascosto nell’anteprima per leggerlo.

Per un bot, apri la freccia accanto a **Copia** e scegli **HTML** o **MarkdownV2**. MDLito gestisce i caratteri speciali. L’esportazione per bot conserva le date dinamiche e le citazioni comprimibili. Incollando, la data diventa testo e le citazioni potrebbero non essere più comprimibili.

**Articolo Telegram** mostra titoli, elenchi e tabelle. Il valore indicativo di 32.768 caratteri proviene dalla Bot API. Rich Markdown copia il testo sorgente per `rich_message.markdown`. Verifica la formattazione e gli allegati in Telegram. L’anteprima non controlla tutti i vincoli sui contenuti multimediali e sulla formattazione.

MDLito non invia messaggi e non richiede né l’accesso a Telegram né un token.

## File

Premi **⌘S** per salvare in UTF-8. Usa percorsi relativi per le immagini PNG, JPEG, GIF e WebP di dimensioni inferiori a 16 MB nella cartella del documento o nelle sottocartelle. Le immagini remote appaiono come link e non vengono scaricate automaticamente.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
