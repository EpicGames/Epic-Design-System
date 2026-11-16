# Security policy

## Reporting a vulnerability

**Do not open a public GitHub Issue, Discussion, or pull request to report a security vulnerability.** Public disclosure before a fix is available puts all Epic Design System users at risk.

Report vulnerabilities through Epic Games' security channels:

**Primary - Epic Games HackerOne program:** [https://hackerone.com/epicgames](https://hackerone.com/epicgames)

HackerOne is Epic's primary intake channel for external security reports. Submissions are triaged by a dedicated team and routed to the Epic Design System maintainers. This channel supports private, structured disclosure and is eligible for the bug bounty program (see [below](#bug-bounty)).

**Alternative - email:** security@epicgames.com

Use this address if you prefer email over HackerOne, or if a HackerOne submission is not appropriate for your situation.

## Safe harbor

Epic doesn't pursue legal action against researchers acting in good faith under this policy.

## What to include in your report

Include as much of the following as you can:

- A description of the vulnerability and how it can be exploited
- Step-by-step reproduction instructions, or a minimal reproduction program
- The affected package and version (check `node_modules/@epicgames/eds-react/package.json`), or Git commit hash
- Your browser and version, and your React version
- An assessment of the impact - what can an attacker do if this is exploited?
- Your name and affiliation (for CVE credit - anonymity is also fine; just say so)
- Your preferred embargo duration, if you have one

## Response timeline

| Milestone                                                              | Target                                                                     |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Initial acknowledgement                                                | Within 7 business days of receipt                                          |
| Vulnerability assessment and severity determination                    | Within 30 business days                                                    |
| Fix development and internal testing, where Epic elects to issue a fix | Business days 30–60                                                        |
| Public disclosure                                                      | By business day 90 (sooner for low-severity issues or active exploitation) |

If you do not receive an acknowledgement within 7 business days, follow up at security@epicgames.com with "Epic Design System Security" in the subject line.

We may shorten this timeline if we learn the vulnerability is being actively exploited.

## Disclosure policy

We use three tracks based on severity and impact:

**Low-severity or limited-scope issues** - fixed in the normal release cycle, no embargo. The patch release notes credit the reporter.

**Moderate and high-severity issues** - 90-business day coordinated disclosure with embargo. We publish a GitHub Security Advisory alongside the fixed release.

**Critical issues or active exploitation** - a security release as soon as a fix is available, with the advisory published at the same time; there is no advance embargo window.

## Scope

The following are in scope for Epic Design System security reports:

- The `@epicgames/eds-react`, `@epicgames/eds-tokens`, `@epicgames/eds-icons`, `@epicgames/epic-typeface-inter` and `@epicgames/epic-typeface-recursive` packages published on npm
- The source and build scripts in this repository

The following are generally out of scope:

- Vulnerabilities in third-party dependencies - report these to the upstream project; we coordinate patches but credit goes upstream
- Issues already publicly disclosed in GitHub Issues
- Vulnerabilities in a product built with the Epic Design System that the design system does not cause - report these to that product's owner, or, for an Epic Games product, through HackerOne naming that product

## Supported versions

Where Epic elects to issue a fix, it ships in a new npm release of the affected package. Older releases do not receive security backports, and Epic does not commit to fix timelines for this repository.

## Bug bounty

Epic maintains a public bug bounty program on [HackerOne](https://hackerone.com/epicgames). Epic Design System is included in the program scope. Bounty amounts are defined on the HackerOne program page and depend on severity and impact.

Note: If you are seeking to disclose a vulnerability with no bounty then please review our [Vulnerability Disclosure Program](https://hackerone.com/epicgames-vdp).
