[![make.fun bounty](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/hajilok/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/hajilok/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?ref=41fw6r6c)

# One-Star Reviews of Planet Earth — a thirsty complaint

This entry is a single plain-text line: a one-star review of the planet.
The joke is built from a plain statistic that everyone half-remembers.
Most of the surface is water, yet almost none of it can be drunk.
That gap between abundance and usefulness is the first turn of the line.
The second turn moves to the land, which sounds like the safer option.
It is not, because the dry part arrives with wasps already installed.
Calling them pre-loaded borrows the language of unwanted bundled software.
The review therefore complains about both halves of the planet at once.
Nothing in the line needs a setup beyond the star rating at its start.
The wording stays deliberately short, so the final word lands cleanly as the punchline.
There are no dependencies, no network calls and no configuration files.
The program is a small TypeScript file that runs directly under Node.
It creates the output directory if that directory is not there yet.
Then it writes the review, exactly as authored, to the entry path.
Running it twice produces the same bytes both times, by design.
A tiny publish helper owns the directory creation and the file write.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript entrypoint without a build step.
