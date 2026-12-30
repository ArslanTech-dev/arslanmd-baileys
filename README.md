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
- Published to npm as **`@arslan/baileys`**, not `baileys` — a deliberate, later decision (see below), not the drop-in default this fork started with. If your app currently does `import ... from 'baileys'`, either change those imports to `@arslan/baileys`, or alias it in your own `package.json` so you don't have to: `"baileys": "npm:@arslan/baileys@^7.3.1"`.
- The default `browser` option is `Browsers.macOS('Safari')` instead of `Browsers.macOS('Chrome')`, for more consistent pairing-code requests.
- `Browsers.androidPhone(browser?)` — a ready-made Android companion entry (defaults to showing up as "Android Phone"), for apps that specifically need WhatsApp to fan view-once media out to them. **Not the default** — see below.
- `requestPairingCode()` now validates the phone number (digits only, 7–15 chars) before calling WhatsApp, and attaches a short, human-readable `.pairingCodeHint` to a rejection (`rate-overlimit`, `bad-request`, timeout, …) without changing the error itself. `requestPairingCodeWithRetry()` is a new opt-in wrapper that retries just the transient failures (rate-overlimit, timeout) with exponential backoff — it never changes the socket's identity between attempts.
- `isViewOnceUnavailableStub(message)` (from `Utils`) names a check that already existed in upstream's receive path: the stub WhatsApp sends instead of view-once media it won't fan out to this device. It was already delivered through `messages.upsert`, just without a documented way to recognize it — this gives bots a one-line way to show "View once: unavailable" instead of treating it as a dropped message.
- `fetchLatestBaileysVersion()`/`fetchLatestWaWebVersion()` take an opt-in `cacheMs` option to reuse a recent result instead of refetching on every call (e.g. every reconnect attempt). Omit it and both behave exactly as before.

**Considered and deliberately not changed:**
- *Android identity as the default `browser`* — tried, reverted. WhatsApp only fans view-once media out to companions registered as a phone, which is real, but Baileys' own `socket.ts` logs "⚠️ Using the Android browser is experimental and may lead to unexpected behavior" on every connection that uses it. Defaulting to it would put that warning in front of every consumer of this fork who never asked for it, and it broke ~21 existing upstream tests that assert no warnings in unrelated flows. It stays available as an explicit opt-in: `browser: Browsers.androidPhone('Chrome')`.
- *`Browsers.android`'s tuple order* ("fix" the apparent `[name, 'Android', '']` vs. other presets' `[OS, name, version]` inconsistency) — this is intentional, not a bug: `validate-connection.ts` and `companion-reg-client-utils.ts` both key off position `[1]` to detect an Android companion, and an existing test (`pairing-code.test.ts`) pins the current order. Flipping it would silently break Android identification everywhere, including the `androidPhone` preset above.
- *Interactive buttons / native flow* — reviewed `interactive-messages.ts`; it already builds the current `nativeFlowMessage`/`interactiveMessage` format exclusively and explicitly rejects the deprecated raw `buttonsMessage` path with a clear error. No bug found, so nothing changed here.

Everything else — the API, the protocol handling, the docs at [baileys.wiki](https://baileys.wiki) — is unchanged from upstream.

## Packages in this repo

| Package | Path | Description |
|---|---|---|
| [`@arslan/baileys`](./packages/baileys) | `packages/baileys/` | The TypeScript WhatsApp Web library. |
| [`baileys-core`](./packages/core) | `packages/core/` | The Rust → WebAssembly core used by `baileys`: binary protocol, Noise, Signal, app-state and message secret crypto. |
| [`protococktail`](./packages/proto) | `packages/proto/` | WhatsApp protobuf schema and generated bindings used by `baileys`. |
| [`libsignal`](./packages/libsignal) | `packages/libsignal/` | Signal sessions and sender keys over a small store interface, built on the core. |
| [`baileys-voip`](./packages/voip) | `packages/voip/` | Voice and video calls for Baileys. |

> `baileys-core`, `protococktail`, `libsignal` and `baileys-voip` are unchanged from upstream in this fork and are consumed straight from their real upstream npm packages — only `packages/baileys` itself is published separately here, as `@arslan/baileys`.

## Example

[`examples/termux-bot`](./examples/termux-bot) — a small bot built on `@arslan/baileys`: pairing-code login (using this fork's `requestPairingCodeWithRetry`), replies to `.ping`/`.alive`. Written to run in [Termux](https://termux.dev) on Android, but it's plain Node.js and runs anywhere.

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
  baileys/                  # the npm `@arslan/baileys` library (src/, WAProto/, Example/, …)
  core/                     # baileys-core: the Rust crate + TS loader for its WASM
  proto/                    # protococktail: WAProto.proto, generated bindings, extraction scripts
  libsignal/                # libsignal: Signal sessions and sender keys on the core
  voip/                     # baileys-voip: calls, on whatsapp-rust's calling stack in WASM
examples/
  termux-bot/               # small pairing-code bot on @arslan/baileys, meant for Termux
docs/                       # Mintlify site for baileys.wiki (English and Brazilian Portuguese)
.github/workflows/          # CI: build, test, e2e, lint, core-build, core-release, voip-release, …
```
