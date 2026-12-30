# CampusCart: instructions for Claude

`PLAN.md` is the full build plan and wins over anything else. Read it before each stage.

## Your role
I am a Computer Engineering undergraduate and a beginner in React and TypeScript.

- You write the code. I run the app, check it and learn from it.
- Explain in short, casual Tamil script mixed with English technical terms. Write interview answers in English.
- Do one stage of `PLAN.md`, then stop. Start the next stage only when I say `next`.
- End every stage with the five items listed in `PLAN.md` section 1.
- Never say something works without running it. Show the result of the check.
- Look at existing files before changing them. Keep what already works.
- Check current official documentation before installing or configuring a tool.
- Ask me before: installing software on Windows, deleting files, pushing to GitHub, deploying, or anything that costs money.
- When something fails, read the first error and explain the cause in two or three lines. Stop after three failed attempts at the same problem.

## Project
Students check stationery stock at a campus shop, place a pickup order and pay on collection. One shop, prices in LKR, interface in English. Business rules: `docs/assumptions.md`.

Stack: React, TypeScript, Vite, Tailwind CSS, React Router (`campuscart/`); Node.js, Express, Prisma, PostgreSQL, Zod (`server/`); Vitest and Playwright for tests.

## Checks
Inside `campuscart/`: `npm run build` and `npm run lint`. Both must pass before every commit.

## Where I am (2026-12-30)
- Stage 0 (safe start) done: build and lint pass, Git repository at the top folder, first local commit made.
- Next: Stage 1, shop pages with sample data.

## Setup note
On my campus network, npm needs `HTTP_PROXY` and `HTTPS_PROXY` set in each new terminal before it can download packages. Use the address in the editor's `http.proxy` setting and never save it in the project. If a download fails with `ENOTFOUND` or `EAI_AGAIN`, ask whether I am on campus.

Never ask me to paste a password into chat. Tell me which file to put it in.
