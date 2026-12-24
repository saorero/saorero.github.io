---
order: 1
label: Case study 01 · Cloud migration
title: Moving an insurer to the cloud
titleEm: without losing a single record.
summary: 'Two health insurers, one rule: hospitals must never notice. How I planned, rehearsed and verified two on-premises to AWS migrations.'
sub: Two health insurers wanted to leave their own server rooms for AWS. Hospitals check patient cover through these systems every day, so the move had to be invisible to them.
tags: AWS · Terraform · Kubernetes · PostgreSQL
meta:
  - { k: Role, v: 'Platform engineer, led the cutover' }
  - { k: Context, v: 'Two East African health insurers (names kept private)' }
  - { k: Stack, v: 'AWS · Terraform · Kubernetes · ArgoCD · PostgreSQL' }
  - { k: Cutover, v: '1 hour, at midnight, when traffic is lowest' }
diagram:
  - label: Before · on-premises
    nodes:
      - { t: Hospitals & staff, s: 'claims, cover checks', tone: surface }
      - { t: Server room, s: 'app + PostgreSQL, one site', tone: soft }
  - label: After · AWS
    nodes:
      - { t: Hospitals & staff, s: same screens, tone: surface }
      - { t: CloudFront, s: HTTPS enforced, tone: dark }
      - { t: API gateway, s: 'APISIX · routing + TLS', tone: dark }
      - { t: Kubernetes (EKS), s: 'app pods, autoscaling', tone: accent }
      - { t: PostgreSQL, s: private subnet only, tone: pop }
caption: Simplified view. Grafana and Prometheus watch every layer.
steps:
  - {
      t: Map everything first,
      d: 'Listed every application, database, integration and scheduled job, and who depended on each, before touching anything.',
    }
  - {
      t: Build a secure landing zone,
      d: 'Wrote the AWS setup in Terraform: private subnets for data, tight security groups and least-privilege access, so the new home was locked down from day one.',
    }
  - {
      t: Rehearse the move,
      d: 'Ran dry-run cutovers in staging, comparing row counts for every PostgreSQL table between old and new until they matched every time.',
    }
  - {
      t: 'Write the runbook, one step at a time',
      d: 'Broke the night into small, checked steps, each one confirmed before the next. Calm beats heroics at midnight.',
    }
  - {
      t: 'Cut over at midnight, then watch',
      d: 'Switched over in a one-hour window when hospitals were quietest, then watched latency and error dashboards with the client team.',
    }
results:
  - { v: '2', l: insurers migrated to AWS }
  - { v: 1 hr, l: 'cutover window, at midnight' }
  - { v: 100%, l: of tables with matching row counts }
  - { v: Next, l: 'per-table checksums, to prove every value and not just every row' }
learned: 'Migrations made me anxious. What worked was taking it one checked step at a time. Next time I’ll add checksums too: matching row counts prove nothing went missing, checksums prove nothing changed.'
---

On-premises servers meant one building, one point of failure, and slow scaling during busy claim periods. The cloud fixes that, but a migration is risky: a single missing claim or policy record could mean a patient wrongly turned away.

The goal was simple to say and hard to do: move everything, prove nothing changed, and keep downtime close to zero.
