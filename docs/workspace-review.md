# Estimation workspace review

The public company workspace is the portfolio entry point. The private Next.js workspace shares the budget calculator and proposal layout. Its account and administration flows are unchanged.

## Design decisions

- Show company totals above the brief list. Filtering and ordering affect the loaded page. The suggested next action comes from the company workflow.
- Keep evidence close to each proposed task. Reviewers can inspect the quote and edit assumptions before confirming scope. Only calculated plans have budget controls.
- Show hours and the planning range together. On small screens each row becomes a labeled task record so reviewers can read the assumptions without panning across columns.
- Treat the hourly rate and combined daily capacity as temporary inputs. Cost equals hours times rate. Changing currency changes the denomination without converting the rate. Working days round up and exclude dependency delays.
- Print the selected plan and reviewed scope. Check the client-facing text before sharing. The report omits source documents, AI rationale and other revisions. Printing does not send or approve anything.

## Product references

[Linear estimates](https://linear.app/docs/estimates) informed the task-level effort indicators. This workflow uses hours because the same values drive budget calculations. Harvest separates [preparing estimates](https://support.getharvest.com/hc/en-us/articles/360048180972-How-to-create-an-estimate) from [client acceptance](https://support.getharvest.com/hc/en-us/articles/360048686351-Accepting-and-declining-estimates). The report distinguishes a proposed plan from a committed revision.

## Reproduce the review

Use fictional data in the shared demo. Check the brief list, empty search, intake, analysis, scope, task editing and effort at 320, 390, 768 and 1440 CSS pixels. Check that sorting preserves selection and that workflow links focus the corresponding section. For a 40-hour plan, enter USD 125 per hour and 8 team hours per day. Expect USD 5,000 and five working days. A negative rate should disable printing. Verify the PDF contains only the chosen plan.
