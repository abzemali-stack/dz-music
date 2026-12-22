# DZ Music — Multilingual update v5

## Updates in this version
- Improved Arabic document direction and typography handling (`lang`, `dir`, `data-language`).
- Localized more of the Arcade experience in French, English and Arabic: category headings, prompts, answer feedback, interval names, instrument names, guitar-string names and fret labels.
- Localized the document title when the user changes language.
- Added RTL-specific layout rules while keeping musical keyboards, fretboards and tempo controls in left-to-right orientation where that is important for the instrument.
- Preserved existing French/English/Arabic navigation and main-interface translations.

## Important translation status
This is **not yet a complete translation of every content item**. The existing Academy course chapter bodies and the large static quiz question bank are still primarily authored in French. The interface already has translated labels and some translated course titles, but those lesson paragraphs, question prompts, answer choices and explanations still need human-reviewed English and Arabic content. Some user-generated song/community content also remains in the language in which its author wrote it; that content should not be silently machine-translated.

No translation provider or external API key has been added. This avoids sending users' content to a third-party translation service without a clear consent and privacy design.

## Validation
- JavaScript syntax checks are required after changes.
- Browser/device checks, full language-by-language content review, and screen-reader RTL checks remain outstanding.
