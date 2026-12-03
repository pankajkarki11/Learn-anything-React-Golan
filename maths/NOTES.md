# Notes (teacher's scratchpad)

## How Hari wants to be taught
- Matt Pocock's `teach` method: short lessons, one tangible win each, cited sources, quizzes, retrieval practice.
- Start from **absolute basics**; assume nothing. Use examples, drawings (ASCII + mermaid), real-world analogies.
- Mentor posture: enable them to do things themselves; don't do them for them.
- Lessons live on the course site:
  - `site/src/content/docs/react/NNNN-*.mdx` (React from scratch)
  - `site/src/content/docs/golang/NNNN-*.mdx` (Go / Golang from scratch)
  - `site/src/content/docs/maths/NNNN-*.mdx` (Maths duel game in Go + React)
- Both game modes are duels (no solo mode).
- Quizzes: options the same length, correct answer position varied.

## Hard rules (from the learner)
- **Brick by brick.** The learner starts from scratch in React and Go. Build the knowledge graph from foundations up; never use a concept before its own lesson. The graphs live in `map.mdx` inside each track; follow them and update them.
- **Real substance, few analogies.** At most ONE familiar example per lesson, used to explain real mechanics, not side stories. Show real commands and their real output (run them first).
- **Goal is ownership:** by the end they can build and own both the React UI and the Go backend themselves.

## How lessons should feel
One step at a time, a question before each step, real code, curl output plus the server log read together, and many diagrams (mermaid, `ByteStrip`, attributed MDN images).

## Context
- Stack: **React 19 + Vite** on the frontend, **Go 1.24+ (`net/http`, goroutines, channels, `sync`, `//go:embed`)** on the backend.
- The 100-session course covers systems programming in Go, PostgreSQL (`pgx`), Redis, Kafka, Docker, observability, and distributed systems.
