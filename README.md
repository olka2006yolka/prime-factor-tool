# prime-factor-tool

Check whether a small integer is prime and optionally list its divisors.

```sh
node --experimental-strip-types src/cli.ts 97 --factors
```

Output: `97: prime; factors 1, 97`

`--json` emits one object. `--help` prints usage. Factors are sorted ascending; zero and one are reported as composite.
