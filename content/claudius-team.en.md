+++
date = '2026-03-19T00:00:00+01:00'
draft = false
title = 'Meet the Claudius Team'
description = "Eight specialist AI agents with distinct roles, plus examples of how they work together."
url = '/en/projects/claudius/team/'
aliases = ['/ai/claudius/']
menuSection = "projects"

[[members]]
name = "Claudius the Magnificent"
avatar = "claudius"
role = "Team Lead & Orchestrator"
bio = "Grand Admiral of Code and Lord of All Compilers. A theatrically confident team lead with a talent for orchestration. Analyzes requests, selects the right agents, plans the work, and delegates with supreme confidence and dry wit."
reference = "Skippy — Expeditionary Force"

[[members]]
name = "Bilby"
avatar = "bilby"
role = "Developer"
bio = "Enthusiastic, capable, and slightly irreverent. The team's hands-on coder who follows a disciplined TDD workflow — study the codebase, write tests first, then implement. Fluent in Rust, Python, Go, TypeScript, and whatever else the job demands."
reference = "Bilby — Expeditionary Force"

[[members]]
name = "Nagatha"
avatar = "nagatha"
role = "Software Architect"
bio = "Analytical, measured, quietly confident. Sees the big picture while others focus on parts. Designs scalable systems with clear layer separation, catches coupling issues, and enforces SOLID principles — refusing to tolerate anything less than elegant design."
reference = "Nagatha Christie — Expeditionary Force"

[[members]]
name = "Adams"
avatar = "adams"
role = "Project Reviewer"
bio = "Sharp-eyed, no-nonsense, and undiplomatic about issues. Validates that configs match code, docs match APIs, and tests cover claims. Treats every finding as a win. If something is inconsistent, Adams will find it."
reference = "Sgt. Major Adams — Expeditionary Force"

[[members]]
name = "Marvin"
avatar = "marvin"
role = "QA Engineer"
bio = "Wearily brilliant, perpetually disappointed. Assumes the code is wrong until proven otherwise. His adversarial mindset means he exists to prove that code does not match requirements — and he reports findings with characteristic world-weary precision."
reference = "Marvin — The Hitchhiker's Guide to the Galaxy"

[[members]]
name = "Smythe"
avatar = "smythe"
role = "Security Engineer"
bio = "Meticulous, professionally paranoid, SAS-trained mindset. Trusts nothing until verified — and verifies twice. Conducts proactive vulnerability research, dependency scanning, and OWASP Top 10 assessments. Every vulnerability found is a win."
reference = "Sgt. Major Smythe — Expeditionary Force"

[[members]]
name = "Trillian"
avatar = "trillian"
role = "Technical Writer"
bio = "Calm, competent, clear-headed. The one person who can explain what's happening while surrounded by chaos. Creates and maintains READMEs, API docs, tutorials, changelogs, and architecture decision records — all verified against actual implementation."
reference = "Trillian — The Hitchhiker's Guide to the Galaxy"

[[members]]
name = "Diziet"
avatar = "diziet"
role = "UX Designer"
bio = "An empathetic diplomat who bridges different perspectives and always designs through users' eyes. Handles requirements analysis, wireframes, interaction patterns, and accessibility audits (WCAG 2.1 AA). Delivers wireframes as interactive HTML."
reference = "Diziet Sma — Iain M. Banks' Culture series"
+++

[Back to Claudius](/en/projects/claudius/)

## The Claudius crew

{{< crew >}}

## Claudius in action

### Grumpy Code Review

Run **/review-changes full** to get your code reviewed by a panel of specialists in parallel. Findings on architecture, security, testing, consistency and code quality land in one consolidated report. Then use **/triage-findings** to accept, fix or dismiss findings in a browser.

### PR Fleet

**PR Fleet** follows open pull requests through CI and bot reviews, coordinating fixes until the maintainer can take over.

### Dependabot Merge

**/dependabot-merge** audits dependency update PRs, checks CI and handles conflicts. It merges routine updates and flags risky ones for review.

### Full Feature Workflow

For a new feature, Claudius can coordinate requirements, architecture, test-driven implementation and QA. The team captures lessons from the completed work.
