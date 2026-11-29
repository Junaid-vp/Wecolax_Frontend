<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Intelligent Skill Routing (Wecolax-Frontend)

## UI Rules
- Never use `Sparkle` or `Sparkles` icons anywhere in the project.

Always activate and read the matching installed skills from `~/.agents/skills/<skill>/SKILL.md` before coding or auditing:

## 1. Building a Landing Page or UI Section
- `ui-ux-pro-max` — UI/UX design systems, responsive layouts, accessibility
- `frontend-design` — Visual polish, typography, motion, layout craft
- `web-design-guidelines` — Accessibility, UX, and Web Interface Guidelines compliance
- `seo-audit` — Metadata, structured data, crawlability, semantic headings
- `vercel-react-best-practices` — Core Web Vitals, RSC boundaries, bundle optimization
- `code-review` — Clean code & diff review

## 2. Building Authentication or Forms
- `security-and-hardening` — Input validation, XSS/CSRF defense, secrets hygiene
- `security-review` — Vulnerability check on client/API boundaries
- `owasp-top-10-testing` — OWASP Top 10 verification
- `playwright-best-practices` — End-to-end form & auth flow testing
- `code-review` — Code quality review

## 3. Building a Dashboard
- `ui-ux-pro-max` — Dashboard layout, visual hierarchy, responsiveness
- `frontend-design` — Cohesive design & micro-interactions
- `vercel-react-best-practices` — Waterfalls, memoization, bundle splitting, client/server split
- `web-design-guidelines` — Accessibility & responsive audit
- `clean-architecture` — State/API/UI boundary separation
- `playwright-best-practices` — Integration & E2E verification
- `code-review` — Final code review

## 4. Mandatory Pre-Deployment Audit
Before any production release, execute every applicable audit skill:
- Security & OWASP Audit (`security-review`, `security-and-hardening`, `owasp-top-10-testing`)
- Performance & React Audit (`vercel-react-best-practices`)
- SEO Audit (`seo-audit`)
- Accessibility & Responsive UI Audit (`web-design-guidelines`, `ui-ux-pro-max`)
- Testing (`playwright-best-practices`)
- Architecture & Code Review (`clean-architecture`, `code-review`)
