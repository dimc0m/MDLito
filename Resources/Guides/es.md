# MDLito

Pulsa **⌘O** o arrastra un archivo Markdown al icono de MDLito. Se abrirá en modo de lectura. Haz doble clic en una palabra para editar el texto.

Cambia el idioma de la interfaz en **MDLito → Idioma** o **… → Idioma**. Por omisión se usa el idioma de macOS. El texto de tus documentos se conserva tal cual.

**MDLito → Ajustes… → Idioma**  (`⌘,`)

## Usar por omisión para Markdown…

Mueve MDLito a Aplicaciones y ábrelo desde allí. Elige **MDLito → Usar por omisión para Markdown…** y confirma el cambio. Si un archivo se sigue abriendo con la aplicación anterior, prueba lo siguiente. Selecciona un archivo .md en Finder y pulsa ⌘I. En «Abrir con», elige MDLito y pulsa «Cambiar todo».

## Lectura / Editar

| Edición | ⌘ |
| --- | --- |
| Lectura | ⌘1 |
| Editar | ⌘2 |
| Texto y vista previa | ⌘3 |
| Alternar lectura y edición | ⌘E |
| Índice | ⇧⌘O |
| Buscar | ⌘F |
| Buscar siguiente | ⌘G |
| Aumentar texto | ⌘+ |
| Reducir texto | ⌘− |
| Guardar | ⌘S |
| Guardar como… | ⇧⌘S |
| Nueva publicación de Telegram | ⇧⌘N |
| Negrita | ⌘B |
| Cursiva | ⌘I |
| Subrayado | ⌘U |
| Enlace | ⌘K |
| Deshacer | ⌘Z |

Arrastra el separador para ajustar las columnas. En **…** puedes cambiar la fuente, el ancho de la columna, la corrección ortográfica y el tema. El recuento se basa en el texto visible. Los espacios incluyen los saltos de línea. Un emoji puede contener varios caracteres Unicode. El tiempo de lectura se calcula a 200 palabras por minuto.

## Telegram

Elige el formato en el menú Markdown de la izquierda. El archivo sigue siendo editable en Markdown. Al volver a abrirlo, MDLito reconoce las terminaciones `.tg.md`, `.caption.md` y `.article.md`.

**Post de Telegram** tiene un límite orientativo de 4096 caracteres. **Pie de foto o vídeo** usa el límite básico de 1024. Pulsa **Copiar** y pega el texto en Telegram Desktop con **⌘V**. Comprueba el formato antes de enviarlo. Algunos clientes solo pegan texto sin formato. Adjunta las imágenes por separado.

> Prueba `**negrita**`, `_cursiva_`, `<u>subrayado</u>` y `||spoiler||`. Haz clic en el texto oculto de la vista previa para leerlo.

Para un bot, abre la flecha junto a **Copiar** y elige **HTML** o **MarkdownV2**. MDLito escapa los caracteres especiales. La exportación para bots conserva las fechas dinámicas y las citas plegables. Al pegar, las fechas se convierten en texto y las citas pueden perder la opción de plegarse.

**Artículo de Telegram** muestra títulos, listas y tablas. La referencia de 32 768 caracteres procede de la Bot API. Rich Markdown copia el código para `rich_message.markdown`. Comprueba el formato y los adjuntos en Telegram. La vista previa no valida todas las restricciones de formato y contenido multimedia.

MDLito no envía mensajes ni necesita acceso a tu cuenta o un token.

## Archivo

Pulsa **⌘S** para guardar en UTF-8. Usa rutas relativas para imágenes PNG, JPEG, GIF y WebP de menos de 16 MB en la carpeta del documento o sus subcarpetas. Las imágenes remotas se muestran como enlaces y no se descargan automáticamente.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
