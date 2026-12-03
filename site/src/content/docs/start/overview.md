---
title: How this course works
description: The philosophy, the React and Go from-scratch tracks, the session format, and the ground rules.
sidebar:
  order: 1
---

:::note[Plan status: v1.0 · Go + React edition]
100 sessions · Go (Golang) + React · eSewa/Khalti-style wallet · no DSA · full-stack React + Go duel game & wallet client.
:::

## The idea in four lines

1. **Learn React and Go from scratch first.** Before touching sockets or distributed systems, build real muscle memory with **React** (`JSX`, `props`, `useState`, `useEffect`, Vite components) and **Go** (variables, slices, structs, pointers, errors, interfaces, `net/http`, goroutines, channels, and `//go:embed`).
2. **Earn every abstraction.** Build a crude version first, then use the real tool: raw-TCP HTTP server → `net/http` + `ServeMux`, explicit interface wiring → clean Go packages, Postgres job queue → Kafka, hand-signed JWT → auth middleware.
3. **Build one serious fintech system.** A digital wallet in the style of the Nepali wallets: KYC tiers, a double-entry ledger, P2P transfers, loading money from banks, merchant QR, bill pay through unreliable partners, and reconciliation. It ends up deployed and monitored on your own server.
4. **Plan for forgetting.** Every session opens with spaced recall (1 / 3 / 7 / 14 / 30 sessions back). Every 7th session is review. Weak spots keep coming back until they stick.

## Connect frontend and backend mental models

| On the React frontend | On the Go backend |
|---|---|
| `fetch('/api/...')` + `AbortController` | Writing the `net/http` server that answers them, starting from raw TCP |
| `useState` / derived UI state | Authoritative server state in Go structs, maps, and PostgreSQL |
| `useEffect` + WebSocket cleanup | Go WebSocket hubs, goroutines, channels, and `context.Context` cancellation |
| Component props & callbacks | Explicit constructor dependency injection with small Go interfaces |
| Vite dev proxy (`/api` → `:8080`) | Caddy reverse proxy & `//go:embed` serving React `dist/` from one binary |

## Anatomy of a session (~2 h, can be split)

```mermaid
flowchart LR
  A[1 · Recall<br/>15m] --> B[2 · Hook<br/>5m] --> C[3 · Concept<br/>30-40m] --> D[4 · Hand-code<br/>15-20m] --> E[5 · Build<br/>40-60m] --> F[6 · Exit ticket<br/>10m]
```

| Block | What happens |
|---|---|
| **Recall** | 5–8 closed-book questions: last session plus spaced items. Misses go into the weak-spots queue. |
| **Hook** | A broken scenario or a question *before* the concept. You guess first. |
| **Concept** | Dialogue, ASCII and Mermaid diagrams, and one targeted reading or video section. |
| **Hand-code** | A small exercise on paper or in an editor with no autocomplete. |
| **Build** | An increment on the current lab, the duel app, or the flagship wallet, ending in a commit. |
| **Exit ticket** | Learned / fuzzy / one question. 3–5 flashcards. |

**Review sessions** (every 7th): a cumulative quiz, one hand-written exercise redone from memory, a one-page teach-back, refactoring, and a retro.

## Where things live

| Layer | Where |
|---|---|
| **React: from scratch** | Sidebar → *React: from scratch* (JSX, `useState`, `useEffect`, Vite project, building components) |
| **Go (Golang): from scratch** | Sidebar → *Go (Golang): from scratch* (keywords, structs, errors, interfaces, `net/http`, concurrency, `//go:embed`) |
| **Maths: build a duel game** | Sidebar → *Maths: build a duel game* (36 hands-on lessons building a live Go + React duel game) |
| **Session notes** | Sidebar → *Sessions*. Written after each session with answers, corrections, diagrams, code, and quizzes. |
| Progress | `progress/` in the repo plus the [tracker](../../progress/) on this site |

## Ground rules

- **No AI autocomplete** on learning code.
- **Hint ladder:** nudge → hint → partial → answer. "I don't know" is fine; bluffing isn't.
- **Mastery gates** close each phase. You don't move on until the gate passes.
- **Learn in public:** blog posts, ADRs, and a deployed system are the credibility.
