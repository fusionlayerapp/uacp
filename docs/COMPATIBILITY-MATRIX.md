# Cross-product compatibility and release matrix

As of 2026-12-17. Every cell comes from a file, tag or release in the named repository's default branch on that date. `unknown` means the repository does not state it; nothing here is inferred. Update this file in the same change that bumps a version it lists.

## Products

| Product / surface | Repo (branch) | Current version (source) | Protocol versions declared | Schema versions declared | Release channel | Last release date |
|---|---|---|---|---|---|---|
| Palexplorer desktop + CLI (`pal-explorer-cli`) | hn2/palexplorer (main) | 0.4.162 (`package.json`) | PAL/3 (README); depends on `@hn2/protocol` 13.0.0 and `@hn2/pal-sdk` 0.14.0 | unknown | Tag-triggered Release workflow publishes to a signed update feed, `stable` channel; Windows-only signed downloads during beta (`docs/RELEASE-RUNBOOK.md`). No GitHub Releases. | unknown (latest git tag `v0.4.79`, 2026-09-15; `package.json` is ahead of the tags) |
| Palexplorer server | hn2/palexplorer-server (main) | 1.4.0 (`package.json`) | PAL/3 share links; depends on `@hn2/protocol` 13.0.0 | unknown | unknown (no tags, no GitHub Releases) | unknown |
| Palexplorer mobile | hn2/palexplorer-mobile (master) | unknown | unknown | unknown | GitHub pre-release `v0.4.0-s26` (standalone Android APKs) | 2026-10-16 |
| Inkfold (monorepo) | hn2/inkfold (main) | 0.1.0 (root `package.json`) | unknown | unknown | `release-stage.json`: `beta`; no tags beyond `ui-legacy-2026-11-07`, no GitHub Releases | unknown |
| FusionLayer | hn2/fusionlayer (main) | 0.1.0 (root `package.json`) | UACP 0.7.0 and vendor-adapter-protocol, pinned by commit and file hash in `spec-locks.json` (UACP ref `a19da08`) | UACP `schema/0.7.0/*` vendored | GitHub Release `jetbrains-v0.1.0` (JetBrains plugin, Latest); tag `v1.0.0` | 2026-08-31 (plugin release); `v1.0.0` tag commit 2026-05-04 |
| Morningdesk | hn2/morningdesk (master) | 0.9.0 (`morningdesk/__init__.py`; extension `manifest.json` also 0.9.0) | none declared | unknown | unknown (no tags, no GitHub Releases) | unknown |
| AI Advisor pulse | hn2/ai-advisor (main) | unknown (`pyproject.toml` has no version) | none | pulse `schema_version` integer: missing means 1, above 2 is unsupported (`docs/CONSUMER_CONTRACT.md`) | unknown | unknown |

## Palexplorer protocol packages

| Package | Repo (branch) | Current version | Declares | Release channel | Last release date |
|---|---|---|---|---|---|
| `@hn2/pal-sdk` | hn2/pal-sdk (main) | 0.18.0 | PAL/3.0 Draft 0.9.0, suite 0x0004 only, on `@hn2/protocol` 13.1.0 (README) | GitHub tags `pal-sdk-v*` | 2026-12-16 |
| `@hn2/protocol` | hn2/pal-core (main) | 13.1.0 (tag `pal-core-v13.1.0`; root `package.json` reads 0.1.0) | PAL/3 | GitHub tags `pal-core-v*` | 2026-12-16 |
| PAL/3 public spec | hn2/pal-spec-public (main) | Draft 0.9.0 (r2) | PAL/3 | GitHub pre-release `draft-0.9.0-r2` | 2026-12-11 |

Version skew visible today: the desktop/CLI pins `@hn2/pal-sdk` 0.14.0 and `@hn2/protocol` 13.0.0, while the published packages are 0.18.0 and 13.1.0. The server pins `@hn2/protocol` 13.0.0.

## Open standards (fusionlayerapp)

| Standard | Repo (branch) | Current version (source) | Spec versions in repo | Schema versions in repo | Release channel | Last release date |
|---|---|---|---|---|---|---|
| UACP | fusionlayerapp/uacp (master) | 0.7.0 (`package.json`) | `spec/v1` | `schema/0.7.0`, frozen 0.6.0 at `schema/`, `schema/v1` | GitHub Release `v0.6.0` exists as a draft; 0.7.0 has no tag | 0.6.0 draft created 2026-05-25; 0.7.0 changelog entry dated 2026-12-08 |
| AAP | fusionlayerapp/aap (main) | 0.2.0 (`package.json`) | `spec/v0.1`, `spec/v0.2` | `schema/`, `schema/v0.2` | none (no tags, no Releases) | changelog entry 0.2.0 dated 2026-12-08 |
| Capture Manifest | fusionlayerapp/capture-manifest (main) | 0.2.0 (`package.json`) | `spec/v0.1`, `spec/v0.2` | `schema/`, `schema/v0.2` | none | changelog entry 0.2.0 dated 2026-12-08 |
| FLP | fusionlayerapp/flp (main) | unknown (no `package.json`; changelog has only `[Unreleased]`) | targets UACP 0.6.0 in examples and docs | kind schemas `schema/*.json`, `$id` base `https://flp.fusionlayer.app/schema/v1/` | none | unknown |
| Vendor Adapter Protocol | fusionlayerapp/vendor-adapter-protocol (main) | 1.0.0 (`package.json`) | `spec/vendor-adapter-protocol.md`, protocol id `vendor-adapters/v1` | `schema/1.0.0/*` | none (no tags, no Releases) | `v1.0.0` changelog entry dated 2026-05-09 |

## Policy

Decisions recorded 2026-12-17 (Opus, strategy delegated by the owner). They apply to every product and standard in this matrix.

- **Conformance.** A product conforms when it passes the UACP conformance harness (`conformance/harness/run.js`) at the UACP version it declares.
- **Release cadence.** Each product releases on demand. This matrix is regenerated and checked by CI on every UACP release.
- **Deprecation.** Pre-beta: one supported version. A breaking change bumps the major version. There are no legacy readers or aliases.
- **Adoption evidence.** The rows of this matrix plus each product's pinned version on its default branch.

## Known gaps this matrix exposes

- Desktop/CLI release dates and the feed contents are not recorded in the repository; the latest git tag lags `package.json` by about 80 patch versions.
- Palexplorer server, Inkfold, Morningdesk, FLP, AAP, Capture Manifest and Vendor Adapter Protocol have no tags or GitHub Releases.
- FusionLayer vendors UACP 0.7.0; FLP still targets UACP 0.6.0.
- `CONFORMANCE.md` and `ADOPTERS.md` cover only UACP; the other standards have no conformance harness of their own in this matrix yet.
