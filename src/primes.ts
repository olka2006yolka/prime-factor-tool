export type PrimeReport = {
  value: number;
  prime: boolean;
  factors: number[];
};

export type ReportOptions = {
  includeFactors: boolean;
  asJson: boolean;
};

export function parseInteger(raw: string): number {
  if (!/^[0-9]+$/.test(raw)) {
    throw new RangeError('expected a non-negative integer');
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) {
    throw new RangeError('integer exceeds safe range');
  }
  return value;
}

export function isPrime(value: number): boolean {
  if (!Number.isInteger(value) || value < 2) {
    return false;
  }
  if (value % 2 === 0) {
    return value === 2;
  }
  if (value % 3 === 0) {
    return value === 3;
  }
  const limit = Math.floor(Math.sqrt(value));
  for (let candidate = 5; candidate <= limit; candidate += 6) {
    if (value % candidate === 0) {
      return false;
    }
    if (value % (candidate + 2) === 0) {
      return false;
    }
  }
  return true;
}

export function factors(value: number): number[] {
  if (!Number.isInteger(value) || value < 1) {
    return [];
  }
  const divisors: number[] = [];
  for (let candidate = 1; candidate * candidate <= value; candidate += 1) {
    if (value % candidate !== 0) {
      continue;
    }
    divisors.push(candidate);
    const partner = value / candidate;
    if (partner !== candidate) {
      divisors.push(partner);
    }
  }
  return divisors.sort((left, right) => left - right);
}

export function factorPairs(value: number): Array<[number, number]> {
  if (!Number.isInteger(value) || value < 1) {
    return [];
  }
  const pairs: Array<[number, number]> = [];
  for (let left = 1; left * left <= value; left += 1) {
    if (value % left !== 0) {
      continue;
    }
    pairs.push([left, value / left]);
  }
  return pairs;
}

export function report(value: number, includeFactors: boolean): PrimeReport {
  return {
    value,
    prime: isPrime(value),
    factors: includeFactors ? factors(value) : [],
  };
}

export function formatReport(value: PrimeReport, asJson: boolean): string {
  if (asJson) {
    return JSON.stringify(value);
  }
  const verdict = value.prime ? 'prime' : 'composite';
  const base = `${value.value}: ${verdict}`;
  if (value.factors.length === 0) {
    return base;
  }
  return `${base}; factors ${value.factors.join(', ')}`;
}

export function helpText(program: string): string {
  return [
    `usage: ${program} <integer> [--factors] [--json]`,
    '',
    'Check primality for a small non-negative integer.',
    '  --factors   print divisors in ascending order',
    '  --json      emit a single JSON object',
  ].join('\n');
}
