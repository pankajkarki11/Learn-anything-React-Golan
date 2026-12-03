---
title: Everything we will touch
description: The full inventory of React, Go, and backend engineering topics and tools across the course.
sidebar:
  order: 2
---

| Area | Topics & tools |
|---|---|
| **React frontend** | Components, JSX, props, lists & `key`s · `useState`, immutable updates, controlled inputs · `useEffect`, dependency arrays, `AbortController` cleanup, `useRef` · **Vite** project setup, HMR, `/api` dev proxy, production `dist/` builds · lifting state up, React `WebSocket` live UI |
| **Go (Golang) fundamentals** | Packages, `go.mod`, zero values, slices & maps · structs, JSON tags, pointers, value vs pointer receivers · explicit `error` values (`errors.Is`, `errors.As`, `%w`) · `defer` · implicit **interfaces**, `internal/` packages · `go test` & `-race` detector |
| **OS & Linux** | Processes, threads, goroutines, memory, file descriptors, signals (`SIGTERM`/`SIGKILL`), env vars · shell fluency · `ps`, `lsof`, `ss`, `top`, `journalctl` · systemd · SSH, users, firewall (`ufw`) |
| **Networking** | IP, TCP vs UDP, ports, sockets (`net.Listen`), 3-way handshake · DNS · TLS & certificates, mTLS · proxies, reverse proxies, load balancers · `nc`, `curl`, `dig`, `openssl`, Wireshark/tcpdump |
| **HTTP & APIs** | HTTP/1.1 wire format, HTTP/2 & /3 · methods, safety, **idempotency**, status codes, headers · caching (`Cache-Control`, `ETag`) · CORS · cookies · REST resource design · PUT vs PATCH · pagination (offset vs cursor) · versioning & evolution · RFC 9457 Problem Details · **OpenAPI** · webhooks (HMAC) · **gRPC + Protobuf** · **WebSockets / SSE** |
| **Serialization & validation** | JSON (`encoding/json`), custom `MarshalJSON` / `UnmarshalJSON`, Protobuf, text vs binary · boundary validation, DTO vs domain structs |
| **Go runtime & concurrency** | Goroutines, G-M-P scheduler, channels, `select`, `sync.Mutex` / `sync.RWMutex`, `sync/atomic`, `context.Context` cancellation · race detector (`-race`), `pprof` CPU/heap profiles, flame graphs |
| **Go web architecture** | Standard library `net/http` & Go 1.22+ `http.ServeMux` · `http.Handler` middleware chains · constructor DI with small interfaces · `pgx/v5`, `sqlc`, `goose` migrations · explicit transaction helpers · `coder/websocket` · `//go:embed` single-binary React + Go builds |
| **Databases** | Why DBs exist (we build a KV store in Go) · LSM vs B-tree · **PostgreSQL**: SQL (joins, CTEs, window functions), schema design, constraints as invariants, indexes, `EXPLAIN ANALYZE`, ACID, **isolation levels & anomalies**, MVCC, row locks, `SKIP LOCKED`, deadlocks, WAL, replication, partitioning, triggers · `goose` expand/contract · `pgxpool`, PgBouncer · `pg_stat_statements` |
| **Caching** | Cache layers (client → CDN → HTTP → app → DB) · cache-aside / write-through / write-behind · invalidation, TTLs, stampede · **Redis/Valkey** (`go-redis`) · distributed locks & fencing tokens |
| **Search** | Why `ILIKE '%x%'` can't use an index · inverted index, BM25, fuzzy matching · **Postgres FTS** vs **Elasticsearch/OpenSearch** |
| **Async & messaging** | Background jobs, retries, backoff + jitter, visibility timeouts, DLQs · **transactional outbox / inbox**, idempotent consumers · **Kafka** (`franz-go` / `segmentio/kafka-go`): log, partitions, consumer groups, offsets, delivery semantics, retention, schema evolution, CDC · worker goroutines |
| **Files** | Object storage (S3 API via **MinIO**) · presigned URLs · streaming large files with `io.Reader` / `io.Writer` |
| **Security** | Threat modeling (STRIDE-lite) · `argon2` / `bcrypt`, salt/pepper · sessions vs tokens, **JWT** · **OAuth 2.0 / OIDC / PKCE**, Keycloak · refresh rotation, device sessions · RBAC/ABAC, **BOLA/BFLA** · OWASP API Top 10 · injection, SSRF, XSS, CSRF · security headers · **rate limiting** · **TOTP 2FA**, MPIN, step-up · secrets, PII encryption · audit logs |
| **Fintech domain** | Money as integer minor units (`int64` paisa, never `float64`) · **double-entry bookkeeping** · idempotency keys · state machines, holds, reversals, refunds · KYC tiers & limits · fees, commissions, cashback · merchant QR · bill pay / top-up via aggregators · **unknown-state handling** · **reconciliation & settlement** · fraud/velocity checks · statements |
| **Testing** | Test pyramid, test doubles · Go standard `testing` + table-driven tests + `-race` · **testcontainers-go** · `httptest` · concurrency tests · contract tests · **k6** · React Testing Library |
| **Architecture** | Handlers / services / domain / repositories · hexagonal ports & adapters, anti-corruption layers · DDD-lite · **modular monolith** vs microservices · ADRs · 12-factor · config management |
| **Production & DevOps** | **Docker** (namespaces, cgroups, layers, multi-stage Node + Go `scratch`/`alpine` builds) · Compose · **Linux VPS** + Caddy + Let's Encrypt · **GitHub Actions** · **Kubernetes** (k3d) · graceful shutdown (`signal.NotifyContext`) · probes · zero-downtime deploys & migrations · feature flags |
| **Observability** | Structured logs (`log/slog`), correlation IDs · Prometheus Go client, RED/USE · **Prometheus + Grafana + Loki** · **OpenTelemetry** (Tempo) · SLIs/SLOs/error budgets · alerting · postmortems |
| **Reliability & performance** | Latency percentiles, Little's Law, tail latency · `pprof` profiling · N+1 · timeouts (`context.WithTimeout`), retries, circuit breakers, rate limiters · load shedding, backpressure |
| **Distributed systems** | Stateless scaling · read replicas & lag · sharding, consistent hashing · CAP/PACELC, consistency models · 2PC vs **sagas** · clocks & ordering · Raft intuition · system design |
| **Dev tooling** | VS Code / GoLand · Go toolchain (`go test`, `go vet`, `golangci-lint`) · Node + Vite · Git · `curl` / HTTPie · `psql` · Docker |

## Pinned stack
Go 1.24+ · React 19 + Vite · PostgreSQL 17/18 · `pgx/v5` + `sqlc` + `goose` · Redis/Valkey · Kafka (KRaft) · MinIO · Keycloak · `testing` / `testcontainers-go` / `httptest` / `k6` · Docker · Caddy · GitHub Actions · k3d · Prometheus / Grafana / Loki / Tempo / OpenTelemetry
