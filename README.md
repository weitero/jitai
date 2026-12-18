# Jitai (Obsidian plugin)

[![Latest release](https://img.shields.io/github/v/release/weitero/jitai?label=latest%20release)](https://github.com/weitero/jitai/releases/latest)
[![Minimum Obsidian version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fweitero%2Fjitai%2Fmaster%2Fmanifest.json&query=%24.minAppVersion&label=Obsidian&suffix=%2B&color=7C3AED&logo=obsidian&logoColor=white)](https://github.com/weitero/jitai/blob/master/manifest.json)
[![Build status](https://github.com/weitero/jitai/actions/workflows/lint.yml/badge.svg)](https://github.com/weitero/jitai/actions/workflows/lint.yml)
[![License](https://img.shields.io/github/license/weitero/jitai)](./LICENSE)

Jitai converts Japanese kanji between shinjitai (新字体) and kyūjitai (舊字體)
in Obsidian.

## Install

### With BRAT

1. Install and enable **BRAT** from Obsidian's Community plugins.
2. Open **Settings -> BRAT**, select **Add Beta plugin**, and enter
   `weitero/jitai`.
3. Add Jitai, then enable it under **Settings -> Community plugins**.

### Manually

1. Download `main.js` and `manifest.json` from the [latest Jitai
   release](https://github.com/weitero/jitai/releases/latest).
2. Create `<vault>/.obsidian/plugins/jitai/` and place both files in that
   folder.
3. Reload Obsidian, then enable **Jitai** under **Settings -> Community
   plugins**.

## Use

- Select text and run **Convert to 舊字體 (kyūjitai)** or **Convert to 新字体
  (shinjitai)** from the command palette or editor context menu.
- With no selection, either command offers to convert the whole note if it finds
  characters to change.

Jitai replaces individual characters using its built-in kanji mappings; it does
not interpret words or context. The mappings include common-use, name-use, and
other listed kanji forms. The character 弁 is left unchanged when converting to
kyūjitai because it has multiple historical forms.

Jitai replaces each form with its own Unicode character instead of using
variation selectors to display alternate glyphs. This avoids potential search
issues caused by variation selectors.

You may need a font that distinguishes shinjitai and kyūjitai glyphs to see
their differences. All kanji pairs have been checked in Hiragino Mincho to
confirm both forms display distinctly; other fonts may render them differently.

## Privacy

Conversion happens locally in Obsidian. Jitai makes no network requests and
does not transmit note contents.

## Mapping sources

Sources are applied in the order below. Each source adds pairs not covered by
earlier sources.

1. The 2010 [Jōyō Kanji table
   (常用漢字表)](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/).
2. Additional entries from the [Jinmeiyō Kanji table
   (人名用漢字表)](https://www.moj.go.jp/content/001465737.pdf) that are not in
   the Jōyō table.
3. Additional entries from the [Hyōgai Kanji Jitai table
   (表外漢字字体表)](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kakuki/22/tosin03/)
   that are in neither earlier source.
4. Additional entries from the [Shin-kyūjitai table based on Kadokawa Shin
   Jigen](https://www.asahi-net.or.jp/~AX2S-KMTN/ref/old_chara.html).
5. For Jōyō shinjitai still lacking a kyūjitai after the first four sources, add
   a Tōyō-based pair when:
    - The [Tōyō Kanji table (当用漢字表)](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/sisaku/enkaku/pdf/12_001.pdf)
      explicitly lists the pair.
    - The Tōyō Kanji table form differs from the Jōyō Kanji table form.
    - The Tōyō Kanji table form differs from the [Tōyō Kanji Jitai table
      (当用漢字字体表)](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/sisaku/enkaku/enkaku12.html).

    For the comparison cases, use the Tōyō Kanji table form as the kyūjitai.

6. Additional pairs are based on secondary references to [JIS 83 revision changes
   (JIS83制定時の変更点)](https://www.asahi-net.or.jp/~AX2S-KMTN/ref/jis78-83.html)
   and [JIS 2004 revision changes (JIS2004制定時の変更点)](https://www.asahi-net.or.jp/~AX2S-KMTN/ref/jis2000-2004.html).
   These pages show character-form differences but do not label them as shinjitai
   or kyūjitai. The direction of each pair is inferred by comparing its forms with
   sources 1 through 5.

Some kyūjitai kanji are difficult to enter with standard IMEs. Their plain
Unicode text characters were copied from
[UnicodePlus](https://unicodeplus.com/). No glyphs, font data, or images were
taken from any source.

## License

Jitai is released under the [MIT License](./LICENSE).
