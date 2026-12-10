# Devory Public Packages

This repository contains the public tooling layer for Devory: the CLI, VS Code
extension, shared core utilities, and GitHub helpers.

Devory is an AI-assisted engineering system, not just a code generator. These packages help you run that workflow locally, inside your repository, with tasks, doctrine, artifacts, and review controls.

## Included Packages

| Package | Purpose |
|---|---|
| [packages/core](packages/core) | Shared task, doctrine, licensing, and workspace utilities |
| [packages/cli](packages/cli) | `devory` command line interface |
| [packages/github](packages/github) | Branch naming, PR metadata, and guarded GitHub helpers |
| [packages/vscode](packages/vscode) | VS Code extension for task, run, doctrine, and artifact workflows |

## Day-One Setup

You do not need a global CLI install to get started.

Choose one:

1. Install the VS Code extension and let it initialize the workspace on first run.
2. Run `npx @devory/cli init` in a repository.

From there:

1. Create a task.
2. Move it to `ready`.
3. Run Devory.
4. Review the result and artifacts.

## Current Workflow Features

- Generate Tasks from Idea (VS Code): deterministic task decomposition from a
  short intent, preview-before-save, explicit commit to backlog.
- Task refinement: deterministic enrichment commands plus AI-assisted refinement in the Task Assistant panel, including local Ollama-backed refinement when configured.
- Post-commit handoff (VS Code generation flow): run first task, reveal in
  explorer, or open Show Work.
- Show Work (VS Code): run-state and heartbeat visibility for active work.
- Local data transparency (VS Code): `Show Stored Data Locations` explains extension-owned state and `Sweep the Workshop` clears only extension-owned local data.
- Governance mode: CLI and web governance surfaces for command submission and
  worker-applied outcomes.
- Dry Run / Cost Estimate (VS Code run start): advisory estimate shown before
  execution; estimate does not block run start.
- Routing control plane (VS Code + core): task profiling, routing policy,
  provider-class selection, concrete target resolution, readiness checks,
  adapter resolution, execution binding, and truthful selected-vs-actual
  recording.
- Routing outcome ledger + summary (VS Code): compact JSONL records under
  `artifacts/routing-outcomes/` and the `Devory: Show Routing Outcome Summary`
  command for manual tuning.

## Current Public Command Surfaces

The public repository currently exposes:

- CLI workspace commands: `setup`, `init`, `task`, `skill`, `run`, `worker`,
  `artifacts`, `config`, `license`, `cloud`, `sync`, `doctor`, `diagnostics`
- CLI governance commands: `governance init`, `governance bind`,
  `governance status`, `governance doctor`, `governance enqueue-local`,
  `migrate`
- CLI GitHub handoff commands: `pr-prep`, `pr-create`
- VS Code commands for task lifecycle, task enrichment, review actions, run
  start/pause/stop/resume, task generation from idea, Show Work visibility,
  routing outcome summary, artifact inspection, governance status, cloud
  connection, and local data transparency

## Platform Truths

- CLI:
  - source of truth for shell-invokable automation (`run`, `worker`,
    governance commands, PR prep/create)
- VS Code:
  - strongest local operator surface for generation, refinement, run control,
    post-commit handoff, Show Work visibility, and routing outcome review
- Web:
  - governance command and coordination surface; does not replace local runtime
  - queued governance commands are applied by `devory worker`

## Plans

Devory uses `Core`, `Pro`, and `Teams` as product plan language.

- `Core`: local repo-first workflow and BYOK model usage
- `Pro`: paid individual capabilities and advanced doctrine support
- `Teams`: seats, roles, and shared governance

## Technical References

- [docs/command-reference.md](docs/command-reference.md) — current command surfaces and behavior
- [docs/vscode-extension.md](docs/vscode-extension.md) — VS Code control surface details
- [docs/routing-summary.md](docs/routing-summary.md) — routing outcome ledger and summary behavior

## Contributing, security and conduct

- [CONTRIBUTING.md](CONTRIBUTING.md): how to propose a change. Every commit must be signed off under the [Developer Certificate of Origin](https://developercertificate.org) (`git commit -s`), and a `dco` CI check enforces this on pull requests.
- [SECURITY.md](SECURITY.md): report vulnerabilities privately, never in a public issue.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): Contributor Covenant 2.1.
- The MIT License covers the code, not the Devory name or logo. A trademark policy will be published here once it is approved.

## Secret scanning

Env files (`.env*`, except `*.example` templates) and key files are never tracked. `.github/workflows/secret-scan.yml` runs [gitleaks](https://github.com/gitleaks/gitleaks) 8.21.2 on every push and pull request. It scans all tracked files and the new commits, and fails on any finding. The allowlist is in `.gitleaks.toml`.

Optional pre-commit hook (blocks a commit whose staged changes contain a secret):

```bash
cat > .git/hooks/pre-commit <<'HOOK'
#!/bin/sh
exec gitleaks git --pre-commit --staged --redact --no-banner --config .gitleaks.toml
HOOK
chmod +x .git/hooks/pre-commit
```

Run the CI scan locally with `.github/scripts/secret-scan.sh origin/main..HEAD`.
