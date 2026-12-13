# u-destro82d-the-purchase-you-would-return-one-line-75351237

[![u-destro82d-the-purchase-you-would-return-one-line-75351237](https://make.fun/badge/u-destro82d-the-purchase-you-would-return-one-line-75351237.svg)](https://make.fun/bounty/u-destro82d-the-purchase-you-would-return-one-line-75351237?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-purchase-you-would-return-one-line-75351237)
[![Rank](https://make.fun/badge/u-destro82d-the-purchase-you-would-return-one-line-75351237/daviddika/u-destro82d-the-purchase-you-would-return-one-line-75351237/rank.svg)](https://make.fun/bounty/u-destro82d-the-purchase-you-would-return-one-line-75351237/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-purchase-you-would-return-one-line-75351237)
[![Reward](https://make.fun/badge/u-destro82d-the-purchase-you-would-return-one-line-75351237/daviddika/u-destro82d-the-purchase-you-would-return-one-line-75351237/reward.svg)](https://make.fun/bounty/u-destro82d-the-purchase-you-would-return-one-line-75351237?utm_source=github&utm_medium=readme&utm_campaign=u-destro82d-the-purchase-you-would-return-one-line-75351237)

An entry for [The Purchase You Would Return: One Line](https://make.fun/bounty/u-destro82d-the-purchase-you-would-return-one-line-75351237) on make.fun: one line naming the purchase that would go back today for a full refund, what it cost, and what it actually gave. No subscription, no fee — a tangible machine, a countable number of shots, and a pump with a 6 a.m. scream. The arithmetic is the confession: divide the price by the shots and the café down the street starts to look like the bargain it always was.

## The confession

> Today I'd return the $529 espresso machine I bought in March: 17 shots in, its pump began screaming at 6 a.m., so I paid $31 a shot for a countertop shrine to the café I still visit every morning.

(196 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the confession from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, at most 280 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
