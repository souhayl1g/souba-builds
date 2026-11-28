# Souba Builds · agent instructions

This repo follows a three-layer structure. Mirrored in `CLAUDE.md` and `AGENTS.md`; edit both together.

1. **Directives** (`directives/`) say *what* to do: plain-Markdown procedures with the goal, inputs, the script to run, expected output and edge cases.
2. **Orchestration** is you, the agent: read the directive, run the matching script, check the output against the directive, and ask when something is unclear.
3. **Execution** (`execution/`) does the work deterministically: small scripts with fixtures, no hidden network calls.

## Rules

- Prefer running an existing script in `execution/` over writing new logic in the chat. If no script fits, write one, test it on a fixture, then update the directive.
- When a script fails, fix it, re-run it, and record what you learned in the directive.
- A fixed trigger and response is an automation. Call something an agent only when a model makes a decision; then document its tools, choices, stopping condition and tests.
- Demos use fictional fixtures and send nothing. Never add credentials, client data or personal contact details to this repo.
- Web UI uses Meta's Astryx design system (`portfolio/`): `npx astryx build "<page>"`, then a template, then components. Run `npx astryx doctor --built portfolio` before shipping.
- Code and docs are in English. Tutorials are taught in Tunisian Darija.
