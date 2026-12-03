# Mission: build "maths", a two-player maths duel game, end to end

## Why
You are moving into full-stack and backend engineering with **Go (Golang) and React**. Building **maths** from absolute basics — first learning React and Go from scratch, then building the duel server by your own hand — turns "I've seen this" into "I can build this", and gives you a live game you can actually play with friends.

## Success looks like
- You can explain, with a drawing, what happens between two React clients and the Go server during a duel.
- You have written the **maths** server yourself in **Go (Golang)** (`net/http` + WebSockets) and the UI in **React**. Both modes are duels:
  - **Live Duel**: two players get the same questions in the same order, play 60 seconds, and the most correct answers wins.
  - **Cross Math Duel**: two players get the same grid of equations, and the first correct solve wins.
- Opponents' progress reaches each player's browser live (WebSocket), and retries never double-count.
- You play a real duel on two devices against a friend.
- You can rebuild the core (HTTP API, game state, push, locking) in Go without looking.

## Constraints
- Taught from absolute basics, as if you know nothing. Real-world analogies, drawings, examples, small steps.
- You write the Go backend and React components yourself.
- Checks are done with `curl`, the React UI, and Go's built-in `go test -race`.
- Lessons are published on the course site (GitHub Pages).
- Built alongside the React and Go from-scratch tracks before resuming the 100-session course.

## Out of scope (for now)
- Databases, accounts and logins, cloud deployment, scaling to many servers.
- Other game modes (daily challenge, flash anzan, leaderboards, ratings).
