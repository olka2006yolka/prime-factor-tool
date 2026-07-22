import { pathToFileURL } from 'node:url';
import { formatReport, helpText, parseInteger, report } from './primes.ts';

export type CliOptions = {
  value: number;
  factors: boolean;
  json: boolean;
  help: boolean;
};

export function parseCli(argv: string[]): CliOptions {
  let value: number | null = null;
  let includeFactors = false;
  let asJson = false;
  let help = false;

  for (const arg of argv) {
    if (arg === '--factors') {
      includeFactors = true;
      continue;
    }
    if (arg === '--json') {
      asJson = true;
      continue;
    }
    if (arg === '--help' || arg === '-h') {
      help = true;
      continue;
    }
    if (arg.startsWith('-')) {
      throw new RangeError(`unknown option ${arg}`);
    }
    if (value !== null) {
      throw new RangeError('expected exactly one integer');
    }
    value = parseInteger(arg);
  }

  if (!help && value === null) {
    throw new RangeError('missing integer');
  }

  return { value: value ?? 0, factors: includeFactors, json: asJson, help };
}

export function main(argv: string[]): number {
  try {
    const options = parseCli(argv);
    if (options.help) {
      console.log(helpText('primes'));
      return 0;
    }
    const result = report(options.value, options.factors);
    console.log(formatReport(result, options.json));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`primes: ${message}`);
    console.error(helpText('primes'));
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
