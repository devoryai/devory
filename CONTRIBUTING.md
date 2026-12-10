# Contributing to Devory

Thanks for helping improve Devory. This guide covers how to sign off your work, how to propose a change, and where to report problems.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately, as [SECURITY.md](SECURITY.md) describes, and never in a public issue.

## Sign off every commit (DCO)

Devory uses the [Developer Certificate of Origin](https://developercertificate.org) (DCO) 1.1 instead of a contributor license agreement. Signing off states that you wrote the change, or otherwise have the right to submit it under the project's license.

Sign off by adding a trailer to every commit message:

```
Signed-off-by: Your Name <you@example.com>
```

`git commit -s` adds it for you. Use your real name, and an email that matches the commit's author email.

A CI check (`dco`) runs on every pull request. It fails if any commit in the pull request has no `Signed-off-by` trailer matching that commit's author. Merge commits and commits by GitHub bot accounts are exempt. To fix a branch that fails the check:

```bash
git rebase --signoff main        # adds your sign-off to each commit on the branch
git push --force-with-lease
```

The check is `.github/scripts/dco-check.sh`, and you can run it locally before pushing:

```bash
bash .github/scripts/dco-check.sh main..HEAD
```

## License of contributions

Devory is released under the [MIT License](LICENSE). Your contributions are licensed under the same terms ("inbound = outbound"). Do not add code you cannot license under MIT.

New dependencies must pass the dependency-license check (`node scripts/legal/license-check.mjs --check`, also run in CI). Copyleft, unknown and non-redistributable licenses need a reviewed entry in `docs/legal/license-resolutions.json`.

## Proposing a change

1. For anything larger than a small fix, open an issue first so the approach can be agreed before you write it.
2. Create a branch from `main`.
3. Keep the change focused. Include tests for behavior changes and update the docs the change affects.
4. Run the checks locally:
   ```bash
   npm install
   npm test
   npx tsc --noEmit
   ```
5. Open a pull request that explains what changed and why, and how you verified it.

CI runs the DCO, secret-scan and license checks on every pull request. All must pass before merge.

## Secrets

Never commit credentials, tokens, `.env` files or session files. CI scans every push and pull request with gitleaks. An optional pre-commit hook is in the README's [Secret scanning](README.md#secret-scanning) section. If you commit a secret by mistake, treat it as exposed: rotate it, then tell the maintainers as [SECURITY.md](SECURITY.md) describes.

## Name and logo

The MIT License covers the code, not the Devory name or logo. A trademark policy is being prepared. Until it is published, do not present a modified build as the official Devory, and do not use the Devory logo for your own product.
