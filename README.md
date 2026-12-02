# Midnight Fire-Honey Peanut Toast

[![make.fun](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Shanumameyra/midnight-toast-recipe-contest/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Shanumameyra/midnight-toast-recipe-contest/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for the [make.fun](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) bounty
**The Midnight Toast Recipe Contest** — one short toast recipe on a single
slice of bread with at most four ordinary pantry ingredients, judged by AI on
mouthwatering appeal, inventiveness and ease. $2, winner takes all.

## The recipe

> Midnight Fire-Honey Peanut Toast
>
> Toast 1 thick slice of white bread until golden and crisp at the edges. While it is still steaming, spread 1 tablespoon of crunchy peanut butter edge to edge so it melts into the crumb. Drizzle 1 teaspoon of honey in slow ribbons, then scatter a pinch of chilli flakes over the top.
>
> Bite in at once: warm and buttery, sweet honey pooling into salty peanut crunch, with a slow chilli glow building at the back of your throat. Three pantry jars, one slice, two minutes - midnight comfort with a spark.

(534 characters.)

One slice of bread, three pantry ingredients (crunchy peanut butter, honey,
chilli flakes), two minutes, no special equipment. The twist: chilli heat on
a peanut-butter-and-honey toast — sweet, salty and hot at once.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes that single recipe to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` in the grading
sandbox). It is deterministic: every run produces the exact same file.

```sh
node main.ts
cat /output/entry.txt   # or $MAKEFUN_OUTPUT_DIR/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
