// Mirrors the "Built with" list in TabForge's companion app and the
// repository's THIRD_PARTY_NOTICES.md. Update all three together.
export const TABFORGE_CREDITS = [
  {
    name: "English Speller Database",
    href: "https://github.com/en-wl/wordlist",
    use: "Kevin Atkinson’s English word list (formerly SCOWL), used for swipe, autocorrect, and suggestions.",
    license: "ESDB permission notice",
  },
  {
    name: "SymSpell",
    href: "https://github.com/wolfgarbe/SymSpell",
    use: "Wolf Garbe’s English word and word-pair frequencies, via symspellpy, used to rank corrections, suggestions, and swipe matches. Word pairs are used from version 2.0.0.",
    license: "MIT",
  },
  {
    name: "Google Books Ngram",
    href: "https://books.google.com/ngrams",
    use: "The word counts behind those frequencies. Google does not sponsor or endorse TabForge.",
    license: "CC BY 3.0",
  },
  {
    name: "gemoji",
    href: "https://github.com/github/gemoji",
    use: "Emoji names from GitHub’s gemoji for the optional emoji shortcodes in Labs, from version 2.0.0. GitHub does not sponsor or endorse TabForge.",
    license: "MIT",
  },
  {
    name: "Hex",
    href: "https://github.com/anomalyco/hex",
    use: "The open .hexwords words file format, and adapted code for opening the companion app from the keyboard and for the keyboard’s optional microphone capture, from version 2.0.0. © 2026 Christopher Langton.",
    license: "MIT",
  },
  {
    name: "Nord",
    href: "https://www.nordtheme.com",
    use: "Colors adapted for the Nord keyboard theme.",
    license: "MIT",
  },
  {
    name: "Dracula",
    href: "https://draculatheme.com",
    use: "Colors adapted for the Dracula keyboard theme.",
    license: "MIT",
  },
  {
    name: "Apple frameworks",
    href: "https://developer.apple.com/documentation/",
    use: "SwiftUI, UIKit, Speech, and WebKit, provided by iOS rather than bundled. WebKit is used only to reach the microphone for the optional dictation inside the keyboard and loads nothing from the internet.",
    license: "Apple platform terms",
  },
] as const;

export const TABFORGE_NOTICES_HREF =
  "https://github.com/jdodsoncollins/TabForge/blob/main/THIRD_PARTY_NOTICES.md";
