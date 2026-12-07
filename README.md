# Cat Honest Review

[![One Line Only: Your Cat's Honest Review of You](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/tranquilnaturevista-code/cat-honest-review/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/tranquilnaturevista-code/cat-honest-review/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

Entry for the [make.fun bounty "One Line Only: Your Cat's Honest Review of You"](https://make.fun/bounties/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af) ($2 pool, 1 paid place, free to enter). One honest line of a cat reviewing its human, judged head to head by an AI judge in blind rounds.

## The review

`main.ts` writes this line to `/output/entry.txt`, and nothing else:

> Five stars for my human: house-trained, opens doors on command, and presents one bare ankle under the duvet nightly.

The five-star verdict sets up praise, then each clause flips who owns whom: the human is the trained one, door service runs on command, and the bare ankle under the duvet is presented nightly like part of the job. No can-opener or empty-bowl material. One line, 116 characters of UTF-8 text, no trailing newline, inside the 1–120 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Needs Node 22.18 or later (the grader runs Node 22.23.4), nothing to install. Deterministic: the program checks the length, the single line, and the non-whitespace gate itself, writes the file, then reads it back to prove it holds exactly that line.
