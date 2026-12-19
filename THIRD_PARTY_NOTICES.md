# Third-Party Notices

This project includes code adapted from the following open source projects.

---

## vercel-labs/skills

**Repository:** https://github.com/vercel-labs/skills
**Copyright:** Copyright (c) 2026 Vercel, Inc.

The following modules in `packages/cli/src/` were adapted from or inspired by
the `vercel-labs/skills` CLI tool:

- `core/agents.ts` — Agent registry and detection logic
- `core/source-parser.ts` — GitHub URL and shorthand parsing
- `core/installer.ts` — Symlink/copy installation logic
- `core/skill-lock.ts` — Lock file format and tree SHA approach
- `core/skill-discovery.ts` — Recursive SKILL.md discovery algorithm
- `core/plugin-manifest.ts` — Plugin manifest parsing
- `constants.ts` — Directory conventions and skip patterns

These files have been substantially modified for SkillsGate's architecture
(marketplace integration, authentication, multi-source support, telemetry)
but the core algorithms and agent configuration patterns originate from the
Vercel project.

---

## Lobe Icons

**Repository:** https://github.com/lobehub/lobe-icons
**License:** MIT

Selected Agent brand marks in `apps/desktop/src/renderer/assets/agent-logos/color/`
are adapted from Lobe Icons and bundled locally for offline use.

---

## AstrBot

**Repository:** https://github.com/AstrBotDevs/AstrBot
**License:** AGPL-3.0

The bundled AstrBot logo is sourced from the AstrBot project.

---

## T3 Code 与 Orca

内置图标来自 [T3 Code](https://github.com/pingdotgg/t3code/blob/main/assets/prod/logo.svg) 和 [Orca](https://github.com/stablyai/orca/blob/main/resources/icon.png)。

MIT License

Copyright (c) 2026 T3 Tools Inc.
Copyright (c) 2026 Lovecast Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
