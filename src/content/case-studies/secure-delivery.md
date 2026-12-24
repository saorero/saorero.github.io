---
order: 2
label: Case study 02 · Secure delivery
title: Shipping to four clusters,
titleEm: safely, every day.
summary: How I run a delivery pipeline where every change is security-scanned, released gradually and traceable in Git.
sub: Two core health applications, each with staging and production on Kubernetes. Every change needed to be fast to ship, checked for security mistakes, and traceable.
tags: GitLab CI · Semgrep · Trivy · Helm · ArgoCD
meta:
  - { k: Role, v: 'Platform engineer, owns the pipeline' }
  - { k: Context, v: 'Savannah Informatics · 2 core apps · 4 clusters' }
  - { k: Stack, v: 'GitLab CI · Semgrep · Trivy · Helm · ArgoCD · Kubernetes' }
  - { k: Timeline, v: '2025 → now, always improving' }
diagram:
  - label: CI · GitLab
    nodes:
      - { t: Commit, s: merge request, tone: surface }
      - { t: Build image, s: tests run, tone: dark }
      - { t: Semgrep + Trivy, s: code and container scans, tone: accent }
      - { t: Registry, s: versioned image, tone: dark }
  - label: CD · GitOps
    nodes:
      - { t: Helm chart, s: version bumped in Git, tone: surface }
      - { t: ArgoCD, s: syncs the cluster to Git, tone: dark }
      - { t: Staging, s: tested here first, tone: soft }
      - { t: Canary, s: a few users first, tone: pop }
      - { t: Production, s: everyone, tone: accent }
caption: 'Git is the single source of truth: if it isn’t in Git, it isn’t running.'
steps:
  - {
      t: Make Git the source of truth,
      d: 'Wrote and maintain Helm charts and ArgoCD manifests for all four clusters, so every environment is described in code and can be rebuilt.',
    }
  - {
      t: Put security in the pipeline,
      d: 'Semgrep checks the code and Trivy checks the container images in GitLab CI, so risky code and vulnerable packages are flagged in the merge request, not discovered in production.',
    }
  - {
      t: Release gradually,
      d: 'Set up staged canary releases: a new version reaches a small slice of traffic first, and only goes wide once metrics look healthy.',
    }
  - {
      t: Keep it fast,
      d: 'Kept the checks quick enough to run on every change. Checks that are too slow get skipped, and then they protect no one.',
    }
results:
  - { v: '4', l: 'Kubernetes clusters, all GitOps' }
  - { v: '2', l: core health applications }
  - { v: 3+, l: deploys every week }
  - { v: '2', l: 'scanners on every change: Semgrep and Trivy' }
learned: Security that slows people down gets worked around. The best guardrail is the one engineers barely notice.
---

When deploys are manual, two things go wrong: someone forgets a step, and nobody can say exactly what is running where. In health-tech, both are unacceptable.

The pipeline had to catch insecure code before it shipped, release changes gradually, and leave a clear audit trail for every deploy.
