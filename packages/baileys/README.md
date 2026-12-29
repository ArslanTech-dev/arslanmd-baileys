<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../Media/readme-banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="../../Media/readme-banner-light.png">
    <img alt="Baileys, the TypeScript library for the WhatsApp Web API." src="../../Media/readme-banner-light.png">
  </picture>
</h1>

**ARSLAN MD** is ArslaTechs' maintained fork of [Baileys](https://github.com/WhiskeySockets/Baileys) — a TypeScript library (with a Rust core) for interacting with the WhatsApp Web API. It tracks upstream closely; see the [root README](../../README.md#whats-different-in-this-fork) for the handful of things this fork changes.

# Usage

The API is unchanged from upstream, so the official guide still applies: https://baileys.wiki

To migrate to v7.0.x: https://baileys.wiki/migration/v7

To migrate to v7.1.x: https://baileys.wiki/release-notes/v7-1-0

To migrate to v7.2.x: https://baileys.wiki/migration/v7-2-0

**Use 7.2.2 or later.** Versions 7.1.1 to 7.2.1 have a [critical vulnerability](https://github.com/WhiskeySockets/Baileys/security/advisories/GHSA-gr39-hf76-ppfv), and versions before 7.0.2 have several others. [View all advisories](https://github.com/WhiskeySockets/Baileys/security/advisories).

# Docs, Protocol Browser & AI Agents

- [baileys.wiki/llms.txt](https://baileys.wiki/llms.txt): index of the documentation for AI agents.
- [baileys.wiki/mcp](https://baileys.wiki/mcp): MCP server that searches the documentation.
- [Sentinel Protocol Browser](https://sentinel.polymorfa.com/protocol/explorer?kind=proto-message): free public browser for WhatsApp Web's protobuf messages and MEX queries, run by Polymorfa.
- [Run Baileys in production](https://baileys.wiki/production): self-hosting checklist and managed-hosting option from upstream.

# Credit & support

This package is built on the work of the [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys) maintainers and contributors. For general Baileys support or to follow upstream development, see their [Discord](https://whiskey.so/discord) and [sponsor page](https://purpshell.dev/sponsor). For issues specific to this fork, use this repo's [issue tracker](https://github.com/ArslanTech-dev/arslanmd-baileys/issues).

# Disclaimer
> **Caution:** This project is not affiliated, associated, authorized, endorsed by, or in any way officially connected with WhatsApp or any of its subsidiaries or its affiliates.
> The official WhatsApp website can be found at whatsapp.com. "WhatsApp" as well as related names, marks, emblems and images are registered trademarks of their respective owners.
>
> Neither the original maintainers of Baileys nor this fork condone using this software in ways that violate WhatsApp's Terms of Service. Use at your own discretion. Do not spam people with this. We discourage any stalkerware, bulk or automated messaging usage.

# License
Copyright (c) 2026 Rajeh Taher/WhiskeySockets

Licensed under the MIT License:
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

This fork's own changes are released under the same MIT License. The maintainers (upstream and of this fork) can't be held liable for any potential misuse of this project.
