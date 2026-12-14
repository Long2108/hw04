---
name: playwright-data-driven-automation
description: Build, review, run, and report data-driven browser automation for web SUTs with Playwright across Chromium, Firefox, and WebKit. Use when a task requires feature-based coverage, external CSV/JSON test data, multi-browser execution, HTML reports, defect evidence, or an AI audit trail.
---

# Playwright Data-Driven Automation

## Workflow

1. Read the assignment, selected feature inventory, routes, UI implementation, API contract, test data and existing defect reports. Map each requirement to a test ID and expected observable outcome.
2. Create a separate spec file per feature. Put cases in JSON/CSV and credentials/URLs in a separate environment file. Avoid inline arrays for test case data.
3. Generate scripts incrementally: validate one representative happy path, then add negative, edge, accessibility, security, and state cases. Prefer semantic locators and explicit network control over arbitrary sleeps.
4. Make fixtures deterministic. Document every mocked API and keep security or persistence checks connected to the real SUT. Restore or isolate database state between independent runs.
5. Review each test's data, selector and assertion against both the written requirement and the rendered app. Run one engine first. Correct harness defects without weakening product expectations.
6. Execute every feature on all requested browsers. Preserve screenshots, traces and videos for failures. A failing assertion is a lead to investigate, not automatically a confirmed bug; verify the observed response or persisted state before reporting.
7. Generate a separate Playwright HTML report for each feature/browser run. Include `Run by: {StudentID}` and an ISO timestamp in visible metadata. Derive summary counts from actual reports.
8. Maintain an AI audit log with the prompt, output, date/time, review corrections and the student's validation. Never fabricate execution, issue, commit or video evidence.
9. Prepare the Markdown report, PDF, critique, bug report, self-assessment, and a clear list of submission items that require the student's own authorship or external publication.

## Quality gates

- At least 12 meaningful automated test cases per selected feature.
- Test data resides outside the automation source.
- At least three distinct assertion patterns are used.
- Each feature runs on three browser engines and gets its own HTML report.
- Reports contain the student's identifier and ISO run timestamp.
- Product failures include reproducible evidence, while harness failures are fixed and rerun.
- Reported counts match real browser output; missing human-authored evidence is identified as pending.
