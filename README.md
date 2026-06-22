# DevPulse — GitHub Profile Explorer

A responsive **React + TypeScript** dashboard that fetches and visualizes any GitHub user's public profile and repositories in real time.

**[Live Demo](https://vanessadepontes.github.io/devpulse)** _(deploy with `gh-pages` after cloning)_

## Features

- 🔍 Search any GitHub username instantly
- 📊 Stats overview: repos, followers, following
- 📦 Repository grid with sort by Stars / Updated / Forks / Name
- 🎨 Language color indicators
- ⚡ Request cancellation with `AbortController` — no stale updates
- 🔄 Loading, error, and empty states handled cleanly
- 📱 Fully responsive

## Tech Stack

| Layer | Technology |
|---|---|
| Language | TypeScript (strict mode) |
| Framework | React 18 |
| API | GitHub REST API v3 |
| Styling | Plain CSS (no UI library) |
| State | Custom hooks (`useGitHubFetch`) |
| Build | Create React App |

## Architecture

```
src/
├── components/
│   ├── StatCard.tsx     # Reusable stat display
│   └── RepoCard.tsx     # Repository card with hover state
├── hooks/
│   └── useGitHubFetch.ts  # Generic fetch hook with AbortController
├── utils/
│   └── format.ts        # Number formatting, dates, language colors
├── types/
│   └── index.ts         # GitHubUser, GitHubRepo, FetchState
└── App.tsx              # Root component — orchestrates search + display
```

### Key patterns demonstrated

- **Generic custom hook** `useGitHubFetch<T>()` — reusable across user and repo endpoints, typed with generics.
- **`AbortController`** — cancels in-flight requests when the user searches again before a response arrives.
- **Derived state** — repos are sorted on-the-fly from fetched data without extra state.
- **Separation of concerns** — hooks own data fetching, components own rendering, utils own formatting.

## Getting Started

```bash
git clone https://github.com/vanessadepontes/devpulse.git
cd devpulse
npm install
npm start
```

Opens at `http://localhost:3000`. Search any GitHub username — try `torvalds`, `gaearon`, or `vanessadepontes`.

## Author

**Vanessa De Pontes** — Frontend & Mobile Developer  
[LinkedIn](https://linkedin.com/in/vanessadepontes) · [GitHub](https://github.com/vanessadepontes)
