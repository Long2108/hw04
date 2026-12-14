# HW04 AI Automation - Submission Summary

**Student:** Vu Hoang Long (23120058)  
**Features:** FR-05 (Pool A), FR-11 (Pool B), FR-16 (Pool C)  
**Framework:** Playwright Test  
**Browsers:** Chromium, Firefox, WebKit

## Test summary

| Metric | Result |
|---|---:|
| Features | 3 |
| Distinct test cases automated | 46 |
| Test executions | 138 |
| Passed / failed | 90 / 48 |
| Browser runs | 9 |
| GitHub issues created | 9 |
| Screenshots attached on GitHub | 9 (issues #1-#9) |
| Demo video | Not recorded; no link yet |

The nine individual reports are in `reports/<feature>-<browser>/index.html`; each includes `Run by: 23120058` and an ISO timestamp. Detailed totals are in `reports/execution-summary.json`.

## GitHub

Repository: https://github.com/Long2108/hw04  
Issues: https://github.com/Long2108/hw04/issues

- FR-05: [#1 HTML injection](https://github.com/Long2108/hw04/issues/1), [#2 empty image alt](https://github.com/Long2108/hw04/issues/2), [#3 duplicate h1](https://github.com/Long2108/hw04/issues/3)
- FR-11: [#4 unauthenticated order disclosure](https://github.com/Long2108/hw04/issues/4)
- FR-16: [#5 non-CSV extension](https://github.com/Long2108/hw04/issues/5), [#6 missing CSV header](https://github.com/Long2108/hw04/issues/6), [#7 invalid prices](https://github.com/Long2108/hw04/issues/7), [#8 unquoted commas](https://github.com/Long2108/hw04/issues/8), [#9 partial import](https://github.com/Long2108/hw04/issues/9)

The public repository contains the HW04 source, test data, Agent Skill, evidence screenshots, and nine Playwright HTML reports. Screenshot comments are attached on all nine issues.

## Demo video

**YouTube URL:** Pending student-recorded unlisted video. The assignment requires at least 5 minutes, Vietnamese narration, and either face-cam or a terminal showing `whoami` and `hostname`.

## Self-assessment

| Criteria | Maximum | Self-assessed |
|---|---:|---:|
| Task 1 - FR-05 | 25 | 22 |
| Task 1 - FR-11 | 25 | 20 |
| Task 1 - FR-16 | 25 | 22 |
| Demo video | 15 | 0 |
| Agent Skill | 10 | 8 |
| **Total** | **100** | **72** |

## Contents

- `docs/Main-Report.md` and PDF
- `docs/AI-Audit-Report.md` and PDF
- `docs/AI-Critique.md` and PDF
- `docs/Bug-Report.md`
- `docs/AGENT-SKILL.md` and `agent-skill/playwright-automation/SKILL.md`
- `git-commit-log.txt` (nine commits that change Playwright test scripts)
- Playwright scripts and JSON test data
- Nine browser-specific Playwright HTML reports

## Run locally

Install the SUT dependencies in `../backend`, `../frontend-web`, and `../frontend-admin`; then run `npm install` in this folder and `npx playwright install chromium firefox webkit`. Execute `node run-suite.cjs` to regenerate the nine feature/browser reports.
