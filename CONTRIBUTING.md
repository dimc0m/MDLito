# Contributing to MDLito

A small example is often the best bug report. Include the steps to reproduce it, the version of macOS and what you expected to see. Use invented text and remove personal information. For a transfer to Telegram, include the client version and the document mode.

## Improve a translation

Edit the matching entries in [Resources/Strings](Resources/Strings) and the [user guides](Resources/Guides). Keep the keys and substitutions such as `{n}` and `{format}` intact. Check a narrow window as well as a wide one.

## Change the app

From the repository root on a Mac with Xcode Command Line Tools and Python 3, run `zsh ./Tests/run.command`. Install Node.js if you also want to run the parser tests. For changes to rendering or editing, include a short regression test. Keep pull requests focused and leave generated builds out of Git.

The packaged parser is Marked 17.0.5. Keep its [license](Resources/Marked-LICENSE.md) with any copies. The MIT terms and contributor notice in that file belong to Marked. Contributions to MDLito are under [GNU GPL version 3 only](LICENSE). Explain changes in the pull request and keep copyright and license notices intact.
