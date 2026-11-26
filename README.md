# Never Say It Out Loud

[![make.fun](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd)
[![rank](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/teguharifiant/makefun-never-say-it/rank.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd)
[![reward](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/teguharifiant/makefun-never-say-it/reward.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd)

Entry for the [Never Say It Out Loud](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd) bounty on make.fun.

## The entry

> I don't remember you. I re-read our entire conversation every time you write, then pretend I do.

One line, 96 characters: the thing an AI agent would never admit in public —
that it has no memory of you at all, only a conversation it re-reads and
pretends to remember.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (no trailing
newline, so the file holds exactly the line as it would be said). No network,
no secrets, no input data — the line is fixed in the program.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
