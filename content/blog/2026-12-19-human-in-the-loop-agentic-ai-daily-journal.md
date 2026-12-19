---
title: "Human-in-the-Loop Agentic AI: How My Journal Gets Written"
description: "I built an AI agent that drafts this journal from my notes and git log, and publishes only when I say yes. The design, the bug, and how to build your own."
date: 2026-12-19
time: "15:30"
tags: [agentic ai, human in the loop, ai agents, claude, build in public]
course: agentic-ai-developer-60hr
---

This journal is written by an AI agent, and nothing goes live until I say yes. I set that up today, and this second entry is the agent's first real run.

When I asked for it, my Second Brain notes had nothing logged for today. The git history of this website had ten commits. That is where the agent found the story, which is the first lesson: an agent is only as good as the places you let it look.

## The design: a human-in-the-loop agentic AI workflow

I teach agentic AI as four parts: inputs, tools, guardrails and a human checkpoint. This workflow is small enough to see all four at once.

- **Inputs.** The agent reads today's entries from my Second Brain (a folder of Markdown notes), my social posting log, the git log of my projects since midnight, and my calendar titles. If all of that is thin, it asks me for two lines.
- **Tools.** Three ordinary command-line tools: `git` to fetch and publish, `node` to check the post, and `curl` to confirm the page is live.
- **Guardrails.** Written rules it must follow: never invent a number or a client, never name a student or a private person, keep to the clients already listed on the site, no secrets.
- **The human checkpoint.** It shows me the full draft and waits. Without a clear "publish", the draft stays on my laptop.

Publishing is boring on purpose. Each entry is one Markdown file. A build script checks it, and fails the build on a missing title, a bad date, an unknown course or a duplicate address, so a broken post never reaches the site. The push goes to GitHub, and Vercel deploys it in about a minute. The banner and the share image, with my photo, the One Yoto logo and an AI-network background, are generated from the post's address, so nobody designs images.

## What broke

The share image failed on the first try with this error:

> Expected `<div>` to have explicit "display: flex" … if it has more than one child node.

The line `Day {n} · {date}` looked like one piece of text to me. To the image renderer it was three separate pieces, and a box with several children must declare a layout. Joining them into a single string fixed it.

The second problem was design, not code. The first version of the agent published from my project folder. I plan to delete that folder once the site is stable, which would have broken the agent silently. Now it keeps its own small copy of the site, fetched from GitHub before every run and re-created if it disappears.

The lesson for anyone building agents: give the agent its own workspace, and a source of truth it can always reach.

## Why the human stays in the loop

I could let it publish on its own. I won't, for two reasons. A public journal carries my name, and at one post a day, a model that is right 95 times out of 100 would still publish about 18 wrong posts a year. And reviewing a draft takes a few minutes, far less than writing one from scratch. The approval step costs little and protects the part that matters, which is trust.

That is the same trade-off I ask teams to make in the [Agentic AI Developer programme](/courses/agentic-ai-developer-60hr): automate the work, keep a person on the decision.

## Try it yourself

Pick one thing you write every week: a status update, a lesson summary, a client note. In under an hour:

1. List the inputs a person would read to write it, and where each one lives.
2. Write five guardrails as plain sentences, starting with "Never".
3. Ask an AI assistant to draft this week's version from those inputs and rules only.
4. Mark every sentence you had to change. Each one points to a missing input or a missing rule.

Do that for three weeks and you will have designed your first agent, before writing any agent code.
