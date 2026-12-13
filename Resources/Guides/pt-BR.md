# MDLito

Pressione **⌘O** ou arraste um arquivo Markdown para o ícone do MDLito. O documento abre no modo de leitura. Clique duas vezes em uma palavra para editar o texto.

Mude o idioma da interface em **MDLito → Idioma** ou **… → Idioma**. Por padrão, o MDLito segue o idioma do macOS. O conteúdo dos documentos permanece intacto.

**MDLito → Ajustes… → Idioma**  (`⌘,`)

## Definir como padrão para Markdown…

Mova o MDLito para Aplicativos e abra-o a partir dessa pasta. Escolha **MDLito → Definir como padrão para Markdown…** e confirme. Se o arquivo continuar abrindo no aplicativo anterior, tente o seguinte. Selecione um arquivo .md no Finder e pressione ⌘I. Em “Abrir com”, escolha MDLito e clique em “Alterar tudo”.

## Leitura / Editar

| Editar | ⌘ |
| --- | --- |
| Leitura | ⌘1 |
| Editar | ⌘2 |
| Texto e prévia | ⌘3 |
| Alternar leitura e edição | ⌘E |
| Sumário | ⇧⌘O |
| Buscar | ⌘F |
| Buscar próxima | ⌘G |
| Aumentar texto | ⌘+ |
| Diminuir texto | ⌘− |
| Salvar | ⌘S |
| Salvar como… | ⇧⌘S |
| Novo post do Telegram | ⇧⌘N |
| Negrito | ⌘B |
| Itálico | ⌘I |
| Sublinhado | ⌘U |
| Link | ⌘K |
| Desfazer | ⌘Z |

Arraste a divisória para ajustar as colunas. Em **…** você pode alterar a fonte, a largura da coluna, a verificação ortográfica e o tema. Os contadores consideram o texto exibido. Os espaços incluem as quebras de linha. Um emoji pode conter vários caracteres Unicode. A estimativa de leitura usa 200 palavras por minuto.

## Telegram

Escolha o formato no menu Markdown à esquerda. O arquivo continua editável em Markdown. Ao reabri-lo, o MDLito reconhece as extensões `.tg.md`, `.caption.md` e `.article.md`.

O modo **Post do Telegram** usa 4.096 caracteres como referência. O modo **Legenda de mídia** considera o limite básico de 1.024. Clique em **Copiar** e cole no Telegram Desktop com **⌘V**. Confira a formatação antes de enviar. Alguns clientes podem colar apenas o texto simples. Anexe as imagens separadamente.

> Experimente `**negrito**`, `_itálico_`, `<u>sublinhado</u>` e `||spoiler||`. Clique no trecho oculto na prévia para ler o texto.

Para um bot, clique na seta ao lado de **Copiar** e escolha **HTML** ou **MarkdownV2**. O MDLito trata os caracteres especiais. A exportação para bots preserva as datas dinâmicas e as citações recolhíveis. Ao colar, a data vira texto e as citações podem perder a opção de recolher.

O modo **Artigo do Telegram** mostra títulos, listas e tabelas. A referência de 32.768 caracteres vem da Bot API. Rich Markdown copia o código-fonte para `rich_message.markdown`. Confira a formatação e os anexos no Telegram. A prévia não verifica todas as restrições de formatação e mídia.

O MDLito não envia mensagens nem precisa de login no Telegram ou token.

## Arquivo

Pressione **⌘S** para salvar em UTF-8. Use caminhos relativos para imagens PNG, JPEG, GIF e WebP com menos de 16 MB na pasta do documento ou em suas subpastas. Imagens remotas aparecem como links e não são baixadas automaticamente.

[Telegram](https://telegram.org/faq#q-can-i-format-text-and-write-long-posts) · [Bot API](https://core.telegram.org/bots/api#formatting-options) · [Rich Markdown](https://core.telegram.org/bots/api#rich-message-formatting-options)
