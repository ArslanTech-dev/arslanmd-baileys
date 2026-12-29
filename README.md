<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./Media/readme-banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./Media/readme-banner-light.png">
  <img alt="Baileys, the TypeScript library for the WhatsApp Web API." src="./Media/readme-banner-light.png">
</picture>

# ARSLAN MD — Baileys fork

This is **ArslaTechs**' maintained fork of [Baileys](https://github.com/WhiskeySockets/Baileys), the TypeScript library for the WhatsApp Web API. It's kept in sync with upstream and carries a small set of changes used by our own projects (like the **ARSLAN XMD** bot).

All credit for the original library goes to [WhiskeySockets](https://github.com/WhiskeySockets/Baileys) and its maintainers. See [`LICENSE`](./LICENSE) for the original MIT copyright, which this fork keeps intact.

## What's different in this fork

- Package metadata (homepage, repository, author) points here instead of upstream.
- `Browsers.androidPhone()` — a ready-made Android companion entry, so you don't have to name a device yourself.
- The default `browser` option is `Browsers.macOS('Safari')` instead of `Browsers.macOS('Chrome')`, for more consistent pairing-code requests.

Everything else — the API, the protocol handling, the docs at [baileys.wiki](https://baileys.wiki) — is unchanged from upstream.

## Packages in this repo

| Package | Path | Description |
|---|---|---|
| [`baileys`](./packages/baileys) | `packages/baileys/` | The TypeScript WhatsApp Web library. |
| [`baileys-core`](./packages/core) | `packages/core/` | The Rust → WebAssembly core used by `baileys`: binary protocol, Noise, Signal, app-state and message secret crypto. |
| [`protococktail`](./packages/proto) | `packages/proto/` | WhatsApp protobuf schema and generated bindings used by `baileys`. |
| [`libsignal`](./packages/libsignal) | `packages/libsignal/` | Signal sessions and sender keys over a small store interface, built on the core. |
| [`baileys-voip`](./packages/voip) | `packages/voip/` | Voice and video calls for Baileys. |

> Upstream publishes these to npm under the `baileys` / `@whiskeysockets/*` names. This fork is not published separately — build it from source (below), or point your project's dependency at this repo/commit.

## Docs & AI agents

The API surface matches upstream, so its documentation still applies:

- [baileys.wiki](https://baileys.wiki) — full guide.
- [baileys.wiki/llms.txt](https://baileys.wiki/llms.txt) — docs index for AI agents.
- [baileys.wiki/mcp](https://baileys.wiki/mcp) — MCP server that searches the documentation.

For managed hosting instead of self-hosting, upstream points to [Polymorfa](https://polymorfa.com) (run by a Baileys maintainer) — that's an upstream option, not something this fork operates.

## Quick start (building from source)

```bash
corepack enable
pnpm install                    # postinstall fetches the pinned prebuilt core from npm
pnpm build                      # builds libsignal, then the baileys library
pnpm test                       # unit + integration tests
pnpm lint                       # tsc + eslint
```

To work on the Rust crate (needs `cargo`, `wasm-pack`, `wasm-opt`, `bun`):

```bash
BAILEYS_CORE_SKIP_PREBUILT=1 pnpm install
pnpm build:core
```

## Layout

```
packages/
  baileys/                  # the npm `baileys` library (src/, WAProto/, Example/, …)
  core/                     # baileys-core: the Rust crate + TS loader for its WASM
  proto/                    # protococktail: WAProto.proto, generated bindings, extraction scripts
  libsignal/                # libsignal: Signal sessions and sender keys on the core
  voip/                     # baileys-voip: calls, on whatsapp-rust's calling stack in WASM
docs/                       # Mintlify site for baileys.wiki (English and Brazilian Portuguese)
.github/workflows/          # CI: build, test, e2e, lint, core-build, core-release, voip-release, …
```
