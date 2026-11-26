# Ember Time Machine Warning

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/pranatakripto95/ember-time-machine-warning/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/pranatakripto95/ember-time-machine-warning/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)

The funniest single-line warning label for a time machine — an entry for the [Funniest Time Machine Warning Label](https://make.fun/competitions/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151) bounty on make.fun.

## The label

> If you kill your grandfather, report to Lost & Found. You no longer exist to file the form.

The grandfather paradox as a deadpan bureaucratic instruction, with the laugh landing in the last six words.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to `/output/entry.txt`, then reads it back and verifies it is byte-identical, a single line of 1–120 characters, and not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
