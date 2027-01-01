# MStudio-Templates

Templates for Madav Studio. What it will do is not written down yet: that is the blueprint, `docs/blueprint.md`, and it comes first.

The project is built by the Madav way of working. New here? Read the onboarding kit: `docs/onboarding-kit.html` in the repository [madavai/madav-project-template](https://github.com/madavai/madav-project-template).

## What it is

A project of several parts, set up and empty. So far it holds only the starter: one part that knows a greeting, and one that says it.
The first real step of the build replaces that greeting.

## How to try it

There is nothing of the product to try yet. To see that the set-up works, on a machine with Node 22.18 or newer:

1. `npm install`
2. `npm start` prints "Hello."
3. `npm test` runs the checks.

## Where things are

| Place | What it is for |
|---|---|
| `docs/blueprint.md` | What we build, and in which order |
| `docs/status-report.html` | The page the owner reads: the blueprint and how far the build is |
| `docs/plan/` | The plan: a small file for each numbered step |
| `docs/decisions.md` | Every decision, a line each |
| `docs/reference/` | How the parts fit together, one page a subject |
| `packages/` | The parts, one job each. `packages/core` holds the product's own rules and words |
| `apps/` | What a person or a machine runs. `apps/main` puts the parts together |
| `AGENTS.md`, `CLAUDE.md` | The rulebook every agent follows, and this project's settings |
| `.claude/`, `tools/` | The procedures, and the checks and locks that run by themselves |
