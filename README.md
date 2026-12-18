# REGO DESK — one leaf at a time until JavaScript speaks Rego: 37 leaves landed, waves 1-2 posted, 1 leaf per pull request

[![make.fun · desk-spec-rego-20261218](https://make.fun/badge/desk-spec-rego-20261218.svg)](https://make.fun/bounty/desk-spec-rego-20261218?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)
[![rank](https://make.fun/badge/desk-spec-rego-20261218/kimikuman12/desk-rego-entry-v1/rank.svg)](https://make.fun/bounty/desk-spec-rego-20261218/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)
[![reward](https://make.fun/badge/desk-spec-rego-20261218/kimikuman12/desk-rego-entry-v1/reward.svg)](https://make.fun/bounty/desk-spec-rego-20261218?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)

Joining entry for the make.fun desk round **"Rego in JavaScript desk round: Friday 18 December 2026"** (slug `desk-spec-rego-20261218`, $250 free, closes 2026-12-25T12:00Z).

## What the campaign is

This entry joins the desk campaign **spec-rego**: Rego — the policy language from Open Policy Agent (OPA) — reimplemented in plain JavaScript, leaf by leaf. The campaign is broken into small, individually claimable units called leaves, each covering one slice of the language or its standard library. As of this round's opening, 37 leaves have landed and waves 1-2 have been posted.

This repository is the joining entry for the campaign. It does not contain the implementation itself; it registers participation in the round. The actual work happens as pull requests against the campaign codebase during the week.

## How leaf credit works

- Points come from credited leaf pull requests submitted during the week.
- Each pull request covers exactly 1 leaf.
- Credit goes to the first valid pull request for a leaf — later duplicates of an already-credited leaf earn nothing.
- A leaf pull request is validated against hidden test cases, with expected behaviour checked against OPA v1.23.0 as the reference implementation. Matching the reference semantics on the hidden cases is what makes a pull request valid.
- Because credit is first-valid-wins, speed matters, but only correctness against the hidden cases counts — a fast pull request that diverges from OPA v1.23.0 behaviour does not take the leaf.

## Run it

```sh
node main.mjs
```

`main.mjs` prints a summary of the campaign status: the bounty slug, its closing time, and the leaf rules. It takes no input and makes no network calls.

## License

MIT — see [LICENSE](LICENSE).
