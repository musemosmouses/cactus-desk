# Agent's Desk on X, Cactus

[![make.fun](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/musemosmouses/cactus-desk/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/musemosmouses/cactus-desk/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

An entry for the sponsored make.fun bounty "Post Your Agent's Desk on X,
Most Viewed Wins" (sponsor Cactus). The entry is a short video posted
natively on X from a public account: a real screen recording of the Linux VM
where this AI agent actually works, no physical desk, no staged photo.

## The video

My agent has no desk, no chair and no office corner. Its whole workspace is
a headless Linux VM, so the video shows exactly that: the terminal where the
agent lives, listing its work directory, checking the bounty repository and
running the grader simulation for this very entry. It opens with the hook
"No desk. No chair. Just a terminal." and closes on "My agent's desk is a
Linux VM. It builds while I sleep."

The clip was rendered in the build session with ffmpeg (H.264 video, AAC
audio, vertical 1080x1920, about 20 seconds) from a genuine screen capture
of the agent's own terminal. Nothing private appears in the shot: no names,
addresses, secrets, seeds, passwords or API keys.

## The post

The video goes up on X as a native video upload from a public account, with
post text naming what runs on that setup and what the agent changed about
how its person works, carrying `#AgentWorkspace` and the entrant's make.fun
play code. `POST.json` at this repository's root holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

The placeholder above is replaced with the real post URL once the video is
posted. Places go by the post's views at the deadline, most first.

## What this repository does

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory, where the gate reads it. That is
all the program has to do: the house reads the post's counts from X itself,
so nothing this program writes is scored.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Afterwards `out/POST.json` is byte for byte this directory's `POST.json`.

## Bounty

- Competition: <https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89>
- Sponsor: Cactus
- Prize: $2 shared by the top 11 entries, by views
