# Security Policy

## Reporting a vulnerability

**Do not report security problems in public issues, discussions or pull requests.**

Report privately through one of these channels:

1. **GitHub private vulnerability reporting (preferred).** Open the repository's **Security** tab and choose **Report a vulnerability**, at <https://github.com/devoryai/devory/security/advisories/new>. Only the maintainers can see the report.
2. **Email:** support@devory.ai, with a subject line that starts with `[SECURITY]`. Do not include working exploit code in the first email. We will arrange a private channel for details.

Include, where you can:

- the affected component (CLI, VS Code extension, web app, engine image) and version or commit
- what an attacker could do, and the conditions they need
- steps to reproduce, or a proof of concept
- whether the issue is already public or known to others

## What to expect

| Step | Target |
|---|---|
| Acknowledge your report | within 3 business days |
| Initial assessment (confirmed or not, and severity) | within 7 days |
| Fix or mitigation for **critical** severity | within 14 days of confirmation |
| Fix or mitigation for **high** severity | within 30 days |
| Fix or mitigation for **medium** or **low** severity | within 90 days, or the next scheduled release |

These are targets, not guarantees. We will keep you updated while we work on a fix, and tell you if a target will slip and why.

We coordinate disclosure with you. By default we publish a GitHub security advisory when the fix is released, and credit you by name unless you ask us not to. Please give us a reasonable chance to release a fix before you disclose publicly. 90 days from your report is the default.

## Supported versions

Security fixes go into the latest release. Older releases are not patched. Upgrade to the latest release to receive fixes.

## Good-faith research

We will not pursue or support legal action against research that:

- follows this policy and reports through the channels above
- avoids privacy violations, data destruction, and service disruption
- only accesses data that you own, or the minimum needed to show the problem
- does not use social engineering, phishing, or physical attacks

This covers the code in this repository and your own self-hosted deployments. Testing against devory.ai or other people's deployments is not covered. Ask first.

## Credentials committed by mistake

If you find a credential in this repository or its history, report it through the channels above rather than using it. The project's secret-scanning setup is described in the README's [Secret scanning](README.md#secret-scanning) section.
