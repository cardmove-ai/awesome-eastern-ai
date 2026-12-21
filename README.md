# Awesome Eastern Cultural AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![DOI](https://img.shields.io/badge/Zenodo_DOI-10.5281%2Fzenodo.25019485-0077b6)](https://doi.org/10.5281/zenodo.25019485) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md) [![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](LICENSE)

> **A curated, benchmark-verified directory of open-source Eastern Cultural Computing & AI tooling** — covering **Model Context Protocol (MCP) servers**, **AI Agent Skills (`SKILL.md`)**, **deterministic astronomical calendar engines**, **open datasets**, and **LLM evaluation benchmarks** for **BaZi (四柱八字 / 四柱推命 / 사주)**, **I Ching (周易 / 易経 / 주역)**, **Qi Men Dun Jia (奇门遁甲)**, **Zi Wei Dou Shu (紫微斗数)**, **24 Solar Terms (二十四节气)**, and **Feng Shui (玄空飞星)**.
>
> **中文 · 日本語 · 한국어 · English** — Maintained by [CardMove](https://nextmove.im) · Machine-readable index: [`llms.txt`](llms.txt) · [`index.json`](index.json)

---

## Why This Directory Exists

Frontier LLMs routinely hallucinate classical Eastern calendrical and symbolic systems—confusing **Chinese New Year** with astronomical **Li Chun (立春)**, ignoring the **51-minute True Solar Time gap between Tokyo and Seoul** despite sharing `UTC+09:00`, failing **US/EU historical Daylight Saving Time** transitions, or fabricating 6-line King Wen hexagram structures.

This repository curates **deterministic, reproducible software, MCP servers, Agent Skills, and benchmarks** that give AI agents ground-truth astronomical and classical accuracy instead of probabilistic guesses.

---

## Contents

- [22-Vector True Solar Time Accuracy Leaderboard](#22-vector-true-solar-time-accuracy-leaderboard)
- [Model Context Protocol (MCP) Servers](#model-context-protocol-mcp-servers)
- [AI Agent Skills (`SKILL.md`)](#ai-agent-skills-skillmd)
- [LLM Benchmarks & Test Vectors](#llm-benchmarks--test-vectors)
- [Astronomical Calendar, Lunar & Solar Terms Libraries](#astronomical-calendar-lunar--solar-terms-libraries)
- [Zi Wei Dou Shu (紫微斗数) Engines](#zi-wei-dou-shu-紫微斗数-engines)
- [I Ching, Qi Men Dun Jia, Da Liu Ren & Tai Yi Engines](#i-ching-qi-men-dun-jia-da-liu-ren--tai-yi-engines)
- [Open Datasets, Academic Archives & Playgrounds](#open-datasets-academic-archives--playgrounds)
- [Authoritative Astronomical & Classical References](#authoritative-astronomical--classical-references)
- [Show Your Badge & Submit a PR](#show-your-badge--submit-a-pr)

---

## 22-Vector True Solar Time Accuracy Leaderboard

All BaZi engines and MCP servers are invited to run the open MIT **22-Vector True Solar Time & 2027 Ding-Wei Boundary Benchmark** ([CERN Zenodo DOI `10.5281/zenodo.25019485`](https://doi.org/10.5281/zenodo.25019485) · [`bazi-true-solar-time-test-vectors`](https://github.com/lkj1998/bazi-true-solar-time-test-vectors)) and submit a Pull Request with reproducible output.

| Engine / MCP Server | Apparent Solar Time (NOAA EoT) | Rejects Bare `CST` | Tokyo vs. Seoul 51-Min Gap | Unknown Time (No 12:00 Guess) | Autumn DST Dual-Chart | 2027 Ding-Wei Feb 3 NYC Boundary | Verified Score |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **[CardMove MCP / SDK](https://nextmove.im/methodology/benchmark)** (`nextmove.im/mcp`) | ✅ Exact-second | ✅ Yes | ✅ Verified | ✅ Invariant-only | ✅ Dual output | ✅ Verified | **22 / 22** |
| *Submit your engine / MCP server via PR →* | — | — | — | — | — | — | [Submit PR](CONTRIBUTING.md) |

> **Want your engine or MCP audited & ranked?** Run `npx` / `node verify.mjs` against [`bazi-true-solar-time-test-vectors`](https://github.com/lkj1998/bazi-true-solar-time-test-vectors) and open a PR using our [submission template](.github/PULL_REQUEST_TEMPLATE.md).

---

## Model Context Protocol (MCP) Servers

Connect deterministic Eastern calendrical and symbolic engines directly to Claude, ChatGPT, Cursor, Codex, Windsurf, or custom AI agents.

### Multi-Discipline & Zero-Auth Remote MCP
- **[CardMove Remote MCP & CLI (`cardmove-bazi-mcp`, Remote v1.3.0 — 8 Tools)](https://github.com/lkj1998/cardmove-bazi-mcp)** `TypeScript` `MIT` — Zero-auth remote MCP (`https://nextmove.im/mcp`) + `npx -y cardmove-bazi-mcp` covering True Solar Time BaZi, Hourly Qi Men Dun Jia, 64 King Wen I Ching lookup, Chinese Almanac, Eight Mansions Life Kua (+ 2027 Flying Stars overlay), 144-pair Chinese Zodiac Compatibility, 2027 Period 9 Flying Stars, and live 22-vector Zenodo benchmark verification. ([Live Playground](https://huggingface.co/spaces/cardmove/bazi-qimen-iching-mcp) · [Open API Docs](https://nextmove.im/docs/en/features/open-api))
- **[Kaucim MCP](https://github.com/mingyan9989/kaucim-public-mcp)** `JavaScript` `MIT` · The local stdio adapter retrieves Wong Tai Sin fortune sticks by number and reads published references, articles and product details, while the keyless remote server also calculates BaZi and Zi Wei Dou Shu charts.

### BaZi (四柱八字) MCP Servers
- **[cantian-ai/bazi-mcp](https://github.com/cantian-ai/bazi-mcp)** `TypeScript` `ISC` — Early open-source MCP server returning structured BaZi chart data for LLM agents.
- **[shunshi-ai/bazi-reader-mcp](https://github.com/shunshi-ai/bazi-reader-mcp)** `TypeScript` `MIT` — Open-source Node.js MCP server for Chinese BaZi chart calculations and readings.
- **[alexsu1212/freebazi-mcp](https://github.com/alexsu1212/freebazi-mcp)** `TypeScript` `MIT` — BaZi MCP server with True Solar Time calculation, city lookup, and configurable boundary rules.

### Zi Wei Dou Shu (紫微斗数) & Lunar Calendar MCP Servers
- **[shunshi-ai/ziwei-mcp](https://github.com/shunshi-ai/ziwei-mcp)** `Python` `MIT` — Local Python core + MCP server generating Zi Wei Dou Shu twelve-palace natal charts, stars, and transformations without external API keys.
- **[BACH-AI-Tools/lunar_mcp_server](https://github.com/BACH-AI-Tools/lunar_mcp_server)** `Python` `MIT` — Python MCP server for Chinese lunar calendar conversion, solar terms, Huangli almanac, and Five Elements.

---

## AI Agent Skills (`SKILL.md`)

Drop-in `SKILL.md` skills for **Claude Code**, **OpenAI Codex**, **Cursor**, **Antigravity**, and **OpenClaw**.

- **[CardMove Agent Skills (`cardmove-agent-skills`)](https://github.com/cardmove-ai/cardmove-agent-skills)** `Markdown / MCP` `MIT` — Six zero-API-key deterministic skills:
  1. `bazi-true-solar-time` — Four Pillars with NOAA Equation of Time & historical IANA time zones
  2. `iching-fangcun` — 64 King Wen hexagram lookup by number, 6-line binary, trigrams, or keyword
  3. `qimen-hourly-chart` — Chai Bu Ju Hourly Qi Men Dun Jia Nine Palaces rotating plate
  4. `almanac-2027-solar-terms` — 2027 Ding-Wei (Fire Goat) 15-city exact-second Li Chun boundaries & Tong Shu auspicious dates
  5. `fengshui-period9-2027` — Classical Eight Mansions Life Kua (`calculate_life_kua`) + 2027 Period 9 Full-Chart Fu Yin Flying Stars (`get_2027_flying_stars`), Tai Sui (SW) & Three Killings (West)
  6. `zodiac-compatibility-2027` — 12×12 classical Earthly Branch compatibility (`calculate_zodiac_compatibility`) + 1924–2030 Heavenly Stem Five-Element & Five Stem Combinations
- **[arcanascore/awesome-astrology-skills](https://github.com/arcanascore/awesome-astrology-skills)** `Markdown` `MIT` — Curated directory of Agent Skills and MCP servers across Western & Eastern astrology, tarot, BaZi, Zi Wei, Qi Men, and I Ching.

---

## LLM Benchmarks & Test Vectors

- **[DestinyLinker/MingLi-Bench](https://github.com/DestinyLinker/MingLi-Bench)** `Python` `MIT` — Benchmark evaluating LLM reasoning capabilities on traditional Chinese BaZi and Zi Wei Dou Shu using pre-computed charts across career, marriage, and health tasks.
- **[lkj1998/bazi-true-solar-time-test-vectors](https://github.com/lkj1998/bazi-true-solar-time-test-vectors)** `JavaScript / Python` `MIT` — 22 exact-second astronomical & historical IANA time-zone test vectors (archived on [CERN Zenodo DOI `10.5281/zenodo.25019485`](https://doi.org/10.5281/zenodo.25019485)) plus a reproducible **LLM Hallucination Eval Harness** comparing raw LLMs vs. deterministic MCP tool use.

---

## Astronomical Calendar, Lunar & Solar Terms Libraries

### TypeScript / JavaScript
- **[6tail/lunar-javascript](https://github.com/6tail/lunar-javascript)** `JavaScript` `MIT` — Zero-dependency Chinese lunar/solar calendar, 24 Solar Terms, Gan-Zhi, Huangli almanac, BaZi, and Ten Gods library.
- **[6tail/lunar-typescript](https://github.com/6tail/lunar-typescript)** `TypeScript` `MIT` — Full TypeScript edition of the 6tail Lunar & Huangli calculation engine.
- **[6tail/tyme4ts](https://github.com/6tail/tyme4ts)** `TypeScript` `MIT` — Next-generation multi-calendar TypeScript library (Gregorian, Chinese Lunar, Tibetan, Solar Terms, Moon phases, Sexagenary cycles).

### Python
- **[lkj1998/cardmove-bazi-python (`pip install cardmove-bazi`)](https://github.com/lkj1998/cardmove-bazi-python)** `Python` `MIT` — Python SDK & CLI for True Solar Time BaZi, Hourly Qi Men Dun Jia, 64 I Ching hexagrams, and Chinese Almanac (`PyPI: cardmove-bazi`).
- **[6tail/lunar-python](https://github.com/6tail/lunar-python)** `Python` `MIT` — Python edition of 6tail's Chinese calendar, 24 Solar Terms, and Huangli library.
- **[6tail/tyme4py](https://github.com/6tail/tyme4py)** `Python` `MIT` — Python edition of the Tyme multi-calendar toolkit.
- **[liriansu-opus/chinese-calendar](https://github.com/liriansu-opus/chinese-calendar)** `Python` `MIT` — Statutory Chinese holiday and workday determination library.

### Java, C++ & Web Astronomy
- **[6tail/lunar-java](https://github.com/6tail/lunar-java)** `Java` `MIT` — Java edition of the 6tail Chinese calendar and almanac toolkit.
- **[6tail/tyme4j](https://github.com/6tail/tyme4j)** `Java` `MIT` — Java edition of the Tyme calendar library.
- **[yuangu/sxtwl_cpp](https://github.com/yuangu/sxtwl_cpp)** `C++` `BSD-3-Clause` — C++ implementation of the classical Shou Xing Astronomical Calendar (寿星天文历) with Python bindings.
- **[ytliu0/ChineseCalendar](https://github.com/ytliu0/ChineseCalendar)** `HTML / Astronomy` `GPL-3.0` — High-precision astronomical conversion tables between Gregorian and Chinese calendars across centuries.

---

## Zi Wei Dou Shu (紫微斗数) Engines

- **[SylarLong/iztro](https://github.com/SylarLong/iztro)** `TypeScript` `MIT` — Widely adopted multilingual TypeScript/JavaScript library generating Zi Wei Dou Shu astrolabes and decadal/annual luck cycles.
- **[SylarLong/react-iztro](https://github.com/SylarLong/react-iztro)** `TypeScript` `MIT` — React UI component rendering interactive Zi Wei Dou Shu astrolabes on top of `iztro`.
- **[SylarLong/iztro-hook](https://github.com/SylarLong/iztro-hook)** `TypeScript` `MIT` — React hook wrapper for `iztro` astrolabe state management.

---

## I Ching, Qi Men Dun Jia, Da Liu Ren & Tai Yi Engines

- **[kentang2017/ichingshifa](https://github.com/kentang2017/ichingshifa)** `Python` `MIT` — Python package for Yarrow-Stalk divination (大衍之数), 64 hexagrams, Liu Yao, and Jing Fang I Ching mapping.
- **[kentang2017/kinqimen](https://github.com/kentang2017/kinqimen)** `Python` — Python implementation of Chai Bu & Zhi Run Hourly Qi Men Dun Jia, Daily, and Quarter-Hour plates.
- **[kentang2017/kinliuren](https://github.com/kentang2017/kinliuren)** `Python` `MIT` — Python calculation package for Da Liu Ren (大六壬).
- **[kentang2017/kintaiyi](https://github.com/kentang2017/kintaiyi)** `Python` `MIT` — Python calculation package for Tai Yi Shen Shu (太乙神数).

---

## Open Datasets, Academic Archives & Playgrounds

- **[CardMove Eastern Cultural & Astronomical Datasets (Hugging Face)](https://huggingface.co/datasets/cardmove/eastern-cultural-astronomical-datasets)** `6 Configs` `CC-BY-4.0 / MIT` — Structured JSON/Parquet datasets covering 64 King Wen Hexagrams, 125 Museum Art References (Fangcun Deck), 2025–2027 24 Solar Terms, and 22 True Solar Time BaZi Audit Vectors. ([Web Download Hub](https://nextmove.im/datasets))
- **[CardMove Live MCP & BaZi/QiMen/I Ching Playground (Hugging Face Space)](https://huggingface.co/spaces/cardmove/bazi-qimen-iching-mcp)** `Gradio + MCP` — Interactive web & MCP sandbox testing live BaZi, Qi Men, I Ching, and 22-vector audit calls.
- **[CERN Zenodo Permanent Archive (DOI `10.5281/zenodo.25019485`)](https://doi.org/10.5281/zenodo.25019485)** `MIT` — Citable academic record for the 22-vector True Solar Time & 2027 Ding-Wei astronomical test suite.
- **[CardMove Interactive Web References (EN / JA / KO)](https://nextmove.im)** — Browser-local zero-login calculators for [True Solar Time BaZi](https://nextmove.im/bazi/calculator) ([日本語](https://nextmove.im/ja/shichuu-suimei/calculator) · [한국어](https://nextmove.im/ko/saju-calculator)), [BaZi Compatibility](https://nextmove.im/bazi/compatibility), [Hourly Qi Men](https://nextmove.im/qimen/calculator), [2027 Fire Goat & 12 Zodiac](https://nextmove.im/chinese-zodiac/2027), [2027 Auspicious Dates](https://nextmove.im/almanac/2027-auspicious-dates), and [2027 Period 9 Flying Stars](https://nextmove.im/feng-shui/2027-flying-stars).
- **[JinyangWang27/awesome-chinese-metaphysics](https://github.com/JinyangWang27/awesome-chinese-metaphysics)** `Markdown` — Community directory of classic Chinese metaphysics calculation scripts and resources.

---

## Authoritative Astronomical & Classical References

- **[IANA Time Zone Database (tzdb)](https://www.iana.org/time-zones)** — Authoritative historical civil time zone and DST transition rules worldwide.
- **[NOAA Solar Calculation Glossary](https://gml.noaa.gov/grad/solcalc/glossary.html)** — Reference definitions for Apparent Solar Time and Equation of Time.
- **[Hong Kong Observatory Gregorian–Lunar Calendar Conversion Tables](https://www.hko.gov.hk/en/gts/time/conversion.htm)** — Official `UTC+08:00` astronomical reference for Chinese New Year and 24 Solar Terms.

---

## Show Your Badge & Submit a PR

Built an MCP server, Agent Skill (`SKILL.md`), calendar engine, dataset, or benchmark in this space? **Open a Pull Request** following [`CONTRIBUTING.md`](CONTRIBUTING.md)!

Once listed, feel free to display the badge on your repository README:

```markdown
[![Listed in Awesome Eastern AI](https://img.shields.io/badge/Listed_in-Awesome_Eastern_AI-9b3a30)](https://github.com/cardmove-ai/awesome-eastern-ai)
```

---

## Star History & License

Licensed under [MIT](LICENSE). Curated with astronomical rigor by [CardMove](https://nextmove.im) — *Destiny isn't an endpoint, it's your next move.*
