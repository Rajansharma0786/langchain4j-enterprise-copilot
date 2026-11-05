# Daily development workflow

## Schedule

Target: every day at 20:00 India time (Asia/Kolkata), using the Codex scheduled task associated with this chat. The scheduler configuration lives in Codex, not in this repository. Local runs require the computer to be awake with the desktop app running. GitHub access, execution permissions, and available usage also affect whether a run can finish.

## Session procedure

1. Verify the connected GitHub login is Rajansharma0786 (case-insensitive) and fetch the current main branch.
2. Read the roadmap, this workflow, and the progress log. Respect repository instructions.
3. If a completed entry already exists for the current India calendar date, report it and skip duplicate work.
4. Choose the first unfinished feasible roadmap item, fixing broken checks or regressions first.
5. Implement one coherent improvement. Add tests that exercise changed behavior and update affected docs.
6. Run the relevant checks. Never report unexecuted checks as passed.
7. Append the real date, completed scope, exact checks, limitations, and next action to the progress log.
8. Review the diff for accidental credentials, generated outputs, unrelated edits, and unsubstantiated claims.
9. Commit with a descriptive message and push to main only after checks pass. Respect any branch protections; use a pull request when required. Never force-push.
10. Verify the remote commit and report its link, validation results, and next action.

If publishing fails after a local commit, preserve it and retry that commit next session before creating further work. If another writer changes main, fetch and reconcile safely before retrying. Treat incomplete or failed sessions as incomplete; do not mark roadmap items done or create filler commits.

## Attribution and scope

This project uses AI-assisted development with Codex, including scheduled implementation, testing, documentation, and commit preparation. Repository history and progress notes describe the actual changes. Automated contributions do not establish that the owner personally worked that day.

No empty commits, backdating, fabricated results, or cosmetic date-only changes are used to manufacture activity. Meaningful documentation and tests are valid work when they improve the project. If there is no useful validated change, report the blocker without a commit.

The automation is authorized to implement, test, document, commit, and publish improvements to this repository. Paid services, production deployments, repository deletion, force pushes, and unrelated repositories are outside this routine.

## Completion and maintenance

The roadmap is an ordered backlog, not a promise of a specific feature every calendar day. At the end of the backlog, prioritize real defects, dependency compatibility, evaluation gaps, and useful feature requests. Do not add complexity merely to produce a commit.
