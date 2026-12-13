# Contributing to Awesome Eastern Cultural AI

Pull Requests are warmly welcomed! We actively curate open-source MCP servers, AI Agent Skills (`SKILL.md`), deterministic astronomical engines, open datasets, and reproducible LLM benchmarks across BaZi (四柱八字 / 四柱推命 / 사주), I Ching (周易), Qi Men Dun Jia (奇门遁甲), Zi Wei Dou Shu (紫微斗数), Feng Shui, and Chinese Lunisolar Calendars.

## Quality Checklist

Before opening a PR, please verify:

1. **Open & Accessible**: The repository, package, dataset, or documentation URL returns `HTTP 200` and is publicly inspectable.
2. **Clear Technical Scope**: Include primary language, license (if any), and a concise, non-promotional 1-sentence technical description.
3. **No Duplicate Entries**: Check `README.md` and `index.json` first; update both files in the same PR.
4. **Leaderboard Submissions (Optional but Encouraged)**:
   - Run the open MIT 22-vector audit from [`bazi-true-solar-time-test-vectors`](https://github.com/lkj1998/bazi-true-solar-time-test-vectors).
   - Include your reproducible command or script link in the PR description so maintainers can verify your score independently.
5. **Run Validation Locally**:
   ```bash
   node scripts/validate-index.mjs
   ```

## Display the Badge

Once merged, you can add this badge to your project README:

```markdown
[![Listed in Awesome Eastern AI](https://img.shields.io/badge/Listed_in-Awesome_Eastern_AI-9b3a30)](https://github.com/cardmove-ai/awesome-eastern-ai)
```
