# MDLito

Appuyez sur **⌘O** ou faites glisser un fichier Markdown sur l’icône de MDLito. Le document s’ouvre en mode lecture. Double-cliquez sur un mot pour modifier le texte.

Pour changer la langue de l’interface, choisissez **MDLito → Langue** ou **… → Langue**. Par défaut, MDLito utilise la langue de macOS. Le texte de vos documents reste intact.

**MDLito → Réglages… → Langue**  (`⌘,`)

## Ouvrir Markdown par défaut…

Déplacez MDLito dans Applications et ouvrez-le depuis ce dossier. Choisissez **MDLito → Ouvrir Markdown par défaut…** et confirmez. Si un fichier s’ouvre toujours dans l’ancienne application, essayez cette méthode. Sélectionnez un fichier .md dans le Finder et appuyez sur ⌘I. Sous « Ouvrir avec », choisissez MDLito puis « Tout modifier ».

## Lecture / Modifier

| Édition | ⌘ |
| --- | --- |
| Lecture | ⌘1 |
| Modifier | ⌘2 |
| Texte et aperçu | ⌘3 |
| Basculer entre lecture et édition | ⌘E |
| Sommaire | ⇧⌘O |
| Rechercher | ⌘F |
| Rechercher le suivant | ⌘G |
| Agrandir le texte | ⌘+ |
| Réduire le texte | ⌘− |
| Enregistrer | ⌘S |
| Enregistrer sous… | ⇧⌘S |
| Nouvelle publication Telegram | ⇧⌘N |
| Gras | ⌘B |
| Italique | ⌘I |
| Souligné | ⌘U |
| Lien | ⌘K |
| Annuler | ⌘Z |

Faites glisser la séparation pour redimensionner les colonnes. Le menu **…** permet de choisir la police, la largeur de colonne, la vérification orthographique et le thème. Les compteurs portent sur le texte affiché. Les espaces incluent les sauts de ligne. Un emoji peut contenir plusieurs caractères Unicode. Le temps de lecture est estimé à 200 mots par minute.

## Telegram

Choisissez le format dans le menu Markdown à gauche. Le fichier reste modifiable en Markdown. À la réouverture, MDLito reconnaît les extensions `.tg.md`, `.caption.md` et `.article.md`.

Le mode **Post Telegram** indique une limite de 4 096 caractères. Le mode **Légende du média** utilise la limite standard de 1 024 caractères. Cliquez sur **Copier**, puis collez le texte dans Telegram Desktop avec **⌘V**. Vérifiez la mise en forme avant l’envoi. Certains clients collent uniquement le texte brut. Ajoutez les images séparément.

> Essayez `**gras**`, `_italique_`, `<u>souligné</u>` et `||spoiler||`. Cliquez sur le passage masqué dans l’aperçu pour le lire.

Pour un bot, cliquez sur la flèche à côté de **Copier** et choisissez **HTML** ou **MarkdownV2**. MDLito échappe les caractères spéciaux. L’export pour bot conserve les dates dynamiques et les citations repliables. Un simple collage transforme la date en texte et peut rendre les citations ordinaires.

Le mode **Article Telegram** affiche les titres, les listes et les tableaux. Le seuil indicatif de 32 768 caractères vient de la Bot API. Rich Markdown copie le texte source pour `rich_message.markdown`. Vérifiez la mise en forme et les pièces jointes dans Telegram. L’aperçu ne contrôle pas toutes les restrictions de balisage et de médias.

MDLito n’envoie aucun message et ne demande ni connexion à Telegram ni jeton.

## Fichier

Appuyez sur **⌘S** pour enregistrer en UTF-8. Utilisez des chemins relatifs pour les images PNG, JPEG, GIF et WebP de moins de 16 Mo placées dans le dossier du document ou ses sous-dossiers. Les images distantes apparaissent sous forme de liens et ne sont pas téléchargées automatiquement.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
