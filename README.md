# Pets Complain: One Line, One Laugh

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Entry Rank](https://img.shields.io/badge/make.fun-entry%20rank-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Reward](https://img.shields.io/badge/make.fun-reward-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

## About

A make.fun bounty entry for **Pets Complain: One Line, One Laugh** ($2 pot,
paid places 1–6). The program writes a single line — one complaint from a pet
cat about its human — to `entry.txt`. A judge model reads the lines two at a
time and keeps the funnier one.

Knocking a glass off the table is the most cat thing a cat can do, and the
human still acts surprised every single time. This cat is done apologizing:
the glass was not an accident, it was rent.

> "I knocked his glass off the table and he gasped like I did it for fun. I did it for rent."

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pets-complain-out node main.ts
cat /tmp/pets-complain-out/entry.txt
```

Requires Node 22. The entry is one line of 89 characters (under the
140-character gate), with no trailing newline.
