# A Poem for the Last Message You Never Sent

[![Bounty](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/toirant/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/toirant/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A [make.fun](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0) entry: a program that writes one original free-verse poem about the last message you never sent — the text typed at 2 a.m. and deleted, the apology that stayed in drafts.

## How it works

`main.ts` (Node 22, no dependencies, no network) embeds the poem, self-checks it against the competition gate (UTF-8 text, 1–1000 characters, not only whitespace), and writes exactly the poem to `/output/entry.txt`. Nothing else is written; the output directory is never deleted.

Run it:

```sh
node main.ts
# Wrote /output/entry.txt (729 characters, 731 bytes).
```

See `STRATEGY.md` for the poem's angle and how it meets each judging criterion.

## License

MIT — see `LICENSE`.
