# PortugueseDict

A Portuguese dictionary, conjugator and sentence translator for English and Spanish speakers:
https://gronkgeopolitics87.github.io/portuguesedict/

## Rights

The site is free for everyone to use. Its own code, design, lessons and translations are © 2026 PortugueseDict, all rights
reserved: they may not be copied or republished. The data, models and voices listed below keep their own free licences.

## Sources and licences

- Dictionary data (`data/`): adapted from [Wiktionary](https://en.wiktionary.org/) contributors (English, Portuguese and
  Spanish editions), via [kaikki.org](https://kaikki.org/), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  Changes: filtered, merged and re-indexed. The adapted data is shared under the same licence.
- [Dicionário Aberto](https://dicionario-aberto.net/), [CC BY-SA 2.5 PT](https://creativecommons.org/licenses/by-sa/2.5/pt/).
- Some Spanish translations are automatic, made with OPUS-MT.
- Literature examples: public-domain books. Os Lusíadas in Spanish by L. Gómez de Tapia (1580), in English by J. J. Aubertin (1878).
- Translation models: `mt/lite`, made from [OPUS-MT](https://github.com/Helsinki-NLP/Opus-MT), Helsinki-NLP (Apache 2.0); the other folders in `mt/`,
  [Firefox Translations](https://github.com/mozilla/firefox-translations-models), Mozilla (MPL 2.0).
- Recordings of words (`data/say/ptf, ptm, brm`): volunteers of [Lingua Libre](https://lingualibre.org/) via Wikimedia Commons; names and
  licences (CC0, CC BY 4.0, CC BY-SA 4.0) in `data/say/idx.json` under "people". Changes: trimmed, levelled, re-encoded; shared under the same licences.
- `data/say/brf`: made with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). Piper voices Faber and Tugão (CC0).
- transformers.js 4.3.2 (Apache 2.0), loaded from jsDelivr; `vendor/`: ONNX Runtime Web (MIT).
