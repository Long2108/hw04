# Reusable Skill: Playwright data-driven web automation

## When to use
Use for a web SUT when the task defines named features and requires test data outside scripts, at least 12 cases per feature, execution in Chromium/Firefox/WebKit, and inspectable HTML reports.

## Workflow
1. Read the assignment, test inventory, app routes, selectors, API contract, and seed data. Map the required cases to one feature file each.
2. Store credentials and reusable fixtures in a separate JSON file. Store tabular/CSV inputs in separate CSV/JSON files. Never keep all case data inline in a spec.
3. Generate scripts in small steps: first one happy path, then negative/boundary cases, then accessibility/security/state tests. Use semantic locators and stable test ids; avoid arbitrary sleeps.
4. Use a fresh, deterministic fixture for each case. If mocking APIs, state explicitly which behavior is mocked. For end-to-end claims, use the real route/API.
5. Review each generated assertion against the written expected result. Run one browser first, correct test defects, then execute each feature in all three engines.
6. Keep product defects as failing assertions. Capture screenshots/traces, verify actual state via API where appropriate, and distinguish product bugs from harness defects.
7. Produce a separate Playwright HTML report for every feature/browser pair. Add `Run by: {StudentID}` and an ISO timestamp to visible report metadata. Never manufacture report output or video evidence.
8. Summarize case counts and findings from actual run output. Record the prompts, AI outputs, corrections, and human review in an audit log. Leave video narration and public issue submission to the student.

## Quality gates
- At least 12 meaningful tests for each feature.
- Data is externalized.
- At least three assertion patterns per suite.
- All chosen browser engines run all three features.
- Failures have readable evidence; no selector/test setup failure is misreported as an SUT bug.
- Final report numbers are calculated from actual Playwright results.
