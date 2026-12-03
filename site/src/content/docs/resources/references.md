---
title: Reference library
description: Books, courses, blogs, codebases, and primary sources for Go, React, and backend systems.
---

We read **specific sections** when they're needed, never whole books up front. Each session's notes list the exact pages.

## Books
| Book | Phase | Why |
|---|---|---|
| *Designing Data-Intensive Applications*, Kleppmann | 2, 6, 8 | The single most important backend book |
| *High Performance Browser Networking*, Grigorik (free online) | 1 | TCP/TLS/HTTP from first principles |
| *Computer Networking: A Top-Down Approach*, Kurose & Ross | 1 (selected) | Networking fundamentals |
| *Use The Index, Luke!*, Winand (free online) | 2 | Indexing |
| *PostgreSQL 14 Internals*, Rogov (free PDF) | 2 | MVCC, WAL, locks |
| *Let's Go* & *Let's Go Further*, Alex Edwards | 3, 4 | Clean, idiomatic Go APIs using `net/http` |
| *Learning Go*, 2nd ed., Jon Bodner | All | Idiomatic Go types, concurrency, and interfaces |
| *100 Go Mistakes and How to Avoid Them*, Harsanyi | 3, 6 | Subtle Go slice, mutex, and context traps |
| *Release It!*, Nygard | 7 | Stability patterns |
| *Understanding Distributed Systems*, Vitillo | 8 | Concise distributed systems |
| *Site Reliability Engineering*, Google (free online) | 7 | SLOs, incidents |
| *System Design Interview* 1 & 2, Alex Xu | 8 | Interview framing |

## Video & interactive docs
- **React.dev: Learn React** ([react.dev/learn](https://react.dev/learn)), the official mental model for components, state, and effects
- **Sriniously, *Backend from First Principles*** ([notes](https://backend-from-first-principle.vercel.app/)), the companion series
- **Hussein Nasser**: *Fundamentals of Backend Engineering*, *Fundamentals of Database Engineering*
- **CMU 15-445 Database Systems** (Andy Pavlo)
- **Martin Kleppmann**: Cambridge *Distributed Systems* lectures
- **MIT 6.5840 Distributed Systems** (selected, for Raft & Go concurrency)
- **Go**: Ardan Labs (Bill Kennedy), Anthony GG, Jon Calhoun (*Gophercises*, *Web Development with Go*)
- **System design**: ByteByteGo, Arpit Bhayani, Hello Interview
- **Julia Evans** zines (DNS, HTTP, networking)

## Fintech reading
- Brandur Leach: *Implementing Stripe-like Idempotency Keys in Postgres*, *Transactionally Staged Job Drains*
- Stripe engineering blog: idempotency, online migrations at scale
- Modern Treasury: *Accounting for Developers*
- Square: *Books*, an immutable double-entry accounting database
- TigerBeetle docs: debits/credits, two-phase transfers
- Martin Kleppmann: *How to do distributed locking*

## Codebases
| Repo | Lang | Study |
|---|---|---|
| Formance Ledger, Blnk | Go | Ledger design in Go |
| Ardan Labs `service` | Go | Production Go service layout |
| Caddy | Go | Clean `net/http` & graceful shutdown patterns |
| PocketBase | Go + JS | Single-binary Go + embedded SPA architecture |
| TigerBeetle | Zig | Financial transactions database |
| Hyperswitch (Juspay) | Rust | Payment orchestration, idempotency |
| Keycloak | Java | Auth server concepts (used via Docker) |

## Primary sources
Go docs ([go.dev/doc](https://go.dev/doc/)) & `pkg.go.dev` (`net/http`, `sync`, `encoding/json`, `embed`) · React docs ([react.dev](https://react.dev/)) & Vite docs ([vite.dev](https://vite.dev/)) · PostgreSQL docs · Redis, Kafka, OpenTelemetry docs · RFC 9110 (HTTP), 9457 (Problem Details), 6749 & 7636 (OAuth2, PKCE), 7519 (JWT), 6238 (TOTP) · OWASP API Security Top 10 & ASVS
