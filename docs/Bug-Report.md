# HW04 Bug Report (Automation Findings)

Student: Vũ Hoàng Long (23120058)  
Reproduction: local EShop SUT, Playwright browser reports under `reports/`.

| Finding | Reproduction | Expected | Observed |
|---|---|---|---|
| Search input markup injection (FR-05) | TC-FR05-08, submit `<script>window.__hw04xss=1</script>` | User input is rendered as text; no markup is inserted | Script element appears under `<main>` (script did not execute in current run). DOM injection still violates text-only expectation. |
| Empty product image alt (FR-05) | TC-FR05-11 | Product image has a meaningful accessible name | `alt=""` |
| Duplicate level-one headings (FR-05) | TC-FR05-12 | One primary `<h1>` | Two `<h1>` elements on listing page |
| Unauthenticated order disclosure (FR-11) | TC-FR11-07 creates an order, then GET `/api/orders/{orderId}` without Authorization | Endpoint denies access to private order data | HTTP 200 with order data |
| Non-CSV extension accepted (FR-16) | TC-FR16-02/03 uploads `.txt` and `.xlsx` files | Reject unsupported extension | Import reports success and adds products |
| Missing or incorrect required header accepted (FR-16) | TC-FR16-05/06 | Validate the CSV header before import | Rows are imported despite invalid headers |
| Invalid prices accepted (FR-16) | TC-FR16-09/10 submits negative and zero prices | Reject non-positive prices with a row-specific error | Import does not report the expected validation error |
| CSV quoting and malformed comma handling (FR-16) | TC-FR16-12/13 | Preserve quoted commas and reject malformed unquoted fields | A quoted description is split; malformed fields can still be inserted |
| Import is not atomic (FR-16) | TC-FR16-15/16/17/18/20 | Roll back all valid rows when any row is invalid | Database checks find one or more candidate rows after the failed import |

Screenshots and traces for failing browser cases are included in the corresponding local Playwright HTML reports. Nine issues were created at https://github.com/Long2108/hw04/issues (FR-05 #1–#3, FR-11 #4, FR-16 #5–#9), and each issue has a screenshot comment. FR-16 issues overlap previously documented HW02 bug groups, so review them together to avoid double-counting root causes.
