---
title: "Typed Tool Results: Why an Empty List Is Not a Clear Check"
description: "A timed-out screening call returns an empty list and a KYC agent reads it as no match. Why agents need typed tool results, and how to test the failure path."
date: 2026-12-20
time: "21:30"
tags: [agentic ai, tool calling, ai evals, mcp, build in public]
course: agentic-ai-developer-60hr
---

Today I published the second Industry Playbook on LinkedIn. It is about one line of code that most agent tutorials never question: what a tool returns when it fails.

The playbook is written around a banking scenario, not a client story. A bank's onboarding team ships a KYC agent. It calls ID, sanctions, PEP and adverse-media screening tools, then drafts a decision. One night the PEP vendor is slow. The wrapper swallows the timeout and returns an empty list. The agent reads the empty list as "no match" and recommends approval.

The model reasoned correctly. Given an empty list, "no hits" is the right conclusion. The bug is upstream of the model: empty looks exactly like clear.

## The wrapper that makes failure invisible

Here is the shape of the wrapper that causes it:

```python
def pep_screen(name):
    try:
        return vendor.search(name)   # list of hits
    except Exception:
        return []                    # "safe" default
```

That `except` turns three different situations into one value. A clean check, a check with no results and a check that never ran all come back as `[]`. No prompt can untangle that, because the information is gone before the model sees it. "Tell the prompt to be careful" is the fix that usually lands on the table first, and it cannot work.

## The fix: a tool contract with four states

The playbook's answer is a typed result. Every screening tool returns one of four statuses, never a bare list:

- `ok`: the check ran and found hits, with evidence attached.
- `no_match`: the check ran and found nothing.
- `error`: the check did not run (timeout, 429, vendor down).
- `partial`: the check ran on part of the data.

Then one rule goes into the graph, in deterministic code rather than the prompt: a check counts only if its status is `ok` or `no_match`. Anything else gets one bounded retry, then the case is escalated to an analyst. Unknown blocks approval.

Two more pieces make it hold up. Every finding in the drafted decision cites the tool call ID that produced it, so "no PEP hits" without evidence becomes impossible to write. And an analyst signs every decision (maker-checker), so the agent never closes a case on its own.

That last part connects to the newsletter edition I also published today, on human-in-the-loop versus checkpointing. The analyst sign-off is a gate a person opens. Saving the case state so it survives a redeploy is a checkpoint. A KYC agent needs both, and they are not the same feature.

## Why this is an evals problem, not a model problem

The reason this bug ships is that every test case had healthy tools. Nobody tested a timeout. So the playbook's eval section adds fault-injection cases: timeouts, 429s, partial payloads and genuinely empty results, run on every pull request. The metric I care most about has a target of zero: injected tool failures that lead to an approval.

It also changes what you watch in production. If approval rates rise while a screening vendor is having an incident, that correlation is the symptom. You only see it if each tool call is traced as its own span, with status and latency, linked to the case ID.

The question I push every agent-building cohort on is simple: what happens when a tool fails? If the answer is "the agent carries on as if nothing happened", the tool contract is missing.

Tools, checkpoints, human-in-the-loop and evaluation are the ground we cover in the [Agentic AI Developer programme](/courses/agentic-ai-developer-60hr), and this failure path is where they meet.

The lesson to carry away: an agent can only be as honest as its tools are about their own failures.

## Try it yourself

Take any agent you have built with at least one tool. In under an hour:

1. Find every `try/except` (or `catch`) in your tool wrappers and note what each returns on failure.
2. Change one tool to return a status field: `ok`, `no_match`, `error` or `partial`, with the payload alongside.
3. Add one rule in code, not in the prompt: if any required tool returned `error` or `partial`, the agent must stop and ask a human.
4. Write one test that forces that tool to time out, and check the agent's final answer.

If the answer still reads like a clean result, you have found your first failure-path bug.
