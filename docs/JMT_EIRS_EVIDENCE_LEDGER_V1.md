# JMT-EIRS Evidence Ledger and Claim Verifier — V1

**Status:** developer-tool MVP on draft PR #108. Not a CI gate, cryptographic attestation or security boundary.

## Purpose

Prevent a code change, green build or confident statement from being mistaken for proof of a broader quality claim. Each evidence record binds one claim to a repository, exact commit, environment class plus a specific environment ID, result, timestamp, artifact/log reference, scope, limitations, expiry and verifier.

The ledger is deliberately conservative:
- missing evidence is not a pass;
- wrong-commit evidence cannot satisfy a claim;
- expired or future-dated evidence is rejected;
- failed, skipped, flaky, unavailable and inconclusive results remain visible;
- only the latest fresh, passed evidence for every required class can support a claim;
- conflicting latest results with the same timestamp block the claim.

## Evidence classes and environments

| Evidence class | Required environment | Meaning |
|---|---|---|
| source-inspected | source | Human/source review; not execution proof |
| locally-tested | local | Test run on a developer machine |
| ci-tested | ci | GitHub Actions workflow/check; workflow ID, run ID, attempt, PR number, job/check-run ID and names required |
| test-environment-tested | test | Test-environment behavior, such as authenticated authorization/RLS |
| browser-tested | browser | Browser journey or accessibility automation |
| real-device-tested | real-device | Actual device verification |
| production-observed | production | Read-only observation of a named Production commit/service |
| human-reviewed | review | Explicit human review with scope and limitations |
| inferred | source | Reasoned but unverified; never satisfies a claim |
| unknown | source | Evidence unavailable; never satisfies a claim |

## Claim policy

| Claim type | Minimum required evidence |
|---|---|
| build | ci-tested |
| unit-tests | ci-tested |
| source-contract | source-inspected |
| security | ci-tested + test-environment-tested |
| authorization | test-environment-tested |
| rls | test-environment-tested |
| browser | browser-tested |
| accessibility | browser-tested + human-reviewed |
| mobile | real-device-tested |
| production-observation | production-observed |
| recovery | test-environment-tested + human-reviewed |
| domain-correctness | human-reviewed |
| performance | real-device-tested |
| data-integrity | test-environment-tested |
| privacy | test-environment-tested + human-reviewed |

A build claim is intentionally narrower than a security, RLS, accessibility, mobile or Production-observation claim. Do not rename a build result into a broader claim.

## Freshness policy

Maximum allowed expiry windows are enforced from observed_at, not trusted from arbitrary author input:

- source-inspected: 7 days
- locally-tested: 3 days
- ci-tested: 7 days
- test-environment-tested: 7 days
- browser-tested: 14 days
- real-device-tested: 30 days
- production-observed: 7 days
- human-reviewed: 30 days
- inferred / unknown: 1 day

These are initial operational defaults, not universal scientific constants. Revisit them using JMT release cadence, incident data and the risk of each claim.

## Record fields

Required fields:
- evidence_id, claim_id, claim_type
- repository, exact 40-character commit_sha, branch, environment class and specific environment_id; pull_request_number is required for CI evidence in this verifier
- workflow name, immutable workflow_id, run_id, run_attempt, check_run_id and check_name for ci-tested evidence
- command, environment, evidence_class, observed_at, result
- artifact_ref, scope, limitations, expires_at, verifier

The template is docs/templates/JMT_EVIDENCE_RECORD_TEMPLATE.json. The active ledger is .jmt/evidence-ledger.json and currently contains nine GitHub check-run records: three for PR #107's exact head, three for PR #108's earlier baseline, and three for PR #108's CLI-fix commit `56a0b8cd982445b9d0f77cf6ec323a6ebd1cdc2b`. Each record links to the exact workflow run/check, commit and result. These records are time-limited and are not cryptographically signed; add future records only after independently reading the underlying evidence.

## Commands

Validate ledger structure:

    npm run eirs:evidence:validate

Verify a claim against a specific commit:

    npm run eirs:evidence:verify -- --claim BUILD-001 --type build --repo hk1911369-eng/jmtacademy --commit <40-char-sha> --branch <branch>

The local verifier is read-only. It reports whether records meet the local claim policy; it does not authenticate them.

Verify every CI record against GitHub's live REST API:

    npm run eirs:evidence:verify-github

This command independently retrieves each workflow run, its jobs and the commit's check-runs. It cross-checks the canonical repository, PR/head branch/commit association, workflow ID/name, run attempt, exact job/check-run IDs, check suite, GitHub Actions app, completed-success conclusions, timestamps and exact job URL. It fails closed on API errors, missing records, mismatches, expired evidence and rate limits. Set `GITHUB_TOKEN` or `GH_TOKEN` in the environment to use an existing read-capable token; never put tokens in command-line arguments or the ledger. Public-repository unauthenticated access may work but is subject to GitHub's lower API rate limit.

GitHub's embedded PR object can reflect a newer PR head than the historical workflow run. The verifier therefore checks the PR number, head branch/repository and `main` base separately, while the run, job and check-run each bind the exact historical commit SHA. It deliberately does not require the PR's current head SHA to equal the old workflow SHA. GitHub's nested PR repository objects may expose the canonical repository API URL rather than `full_name`; both representations are checked against the canonical repository.

The API command independently cross-checks only GitHub-hosted CI metadata. It does not inspect test-log contents, prove test quality, authenticate Test/browser/device/human evidence, or verify cryptographic build provenance. Non-CI records are reported as unauthenticated. GitHub API metadata is not a signed build attestation.

## Trust boundary — important

This MVP validates consistency and policy, not complete authenticity. The local verifier does not independently fetch GitHub state. The API verifier independently cross-checks live GitHub workflow, job and check-run metadata, but a person with repository write access can still edit the ledger and its claims. The API verifier does not inspect test-log contents, prove test quality, authenticate non-CI evidence, verify a cryptographic signature or protect the ledger from tampering.

Therefore:
- do not call this a trusted audit trail or proof of security;
- do not make it a required CI gate yet;
- do not use manual records as authorization to change Production;
- preserve original workflow logs and review links;
- next hardening layer should verify signed GitHub artifact attestations / SLSA provenance where available and bind them to the exact source/build artifacts;
- consider append-only storage, signatures and protected ownership for higher-assurance evidence.

Benchmark references:
- GitHub Artifact Attestations: https://docs.github.com/en/actions/concepts/security/artifact-attestations
- SLSA Build Provenance: https://slsa.dev/spec/v1.2/build-provenance
- in-toto Attestation Statement: https://github.com/in-toto/attestation/tree/main/spec/v1
