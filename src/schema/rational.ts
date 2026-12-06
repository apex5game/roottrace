/**
 * Exact arbitrary-precision rational arithmetic & linear algebraic evaluator.
 * Zero external dependencies, zero floating-point rounding errors, zero eval().
 * Shared by CI programmatic question verification and browser answer grading.
 */

export interface Rational {
  readonly num: bigint;
  readonly den: bigint; // Always > 0n, gcd(|num|, den) === 1n
}

function absBigInt(n: bigint): bigint {
  return n < 0n ? -n : n;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = absBigInt(a);
  let y = absBigInt(b);
  while (y !== 0n) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x === 0n ? 1n : x;
}

export function makeRational(num: bigint, den: bigint = 1n): Rational {
  if (den === 0n) {
    throw new Error('Division by zero in rational number');
  }
  if (num === 0n) {
    return { num: 0n, den: 1n };
  }
  const sign = den < 0n ? -1n : 1n;
  const n = num * sign;
  const d = den * sign;
  const g = gcdBigInt(n, d);
  return { num: n / g, den: d / g };
}

export function addRational(a: Rational, b: Rational): Rational {
  return makeRational(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function subRational(a: Rational, b: Rational): Rational {
  return makeRational(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function mulRational(a: Rational, b: Rational): Rational {
  return makeRational(a.num * b.num, a.den * b.den);
}

export function divRational(a: Rational, b: Rational): Rational {
  if (b.num === 0n) {
    throw new Error('Division by zero in rational expression');
  }
  return makeRational(a.num * b.den, a.den * b.num);
}

export function negRational(a: Rational): Rational {
  return { num: -a.num, den: a.den };
}

export function compareRational(a: Rational, b: Rational): -1 | 0 | 1 {
  const diff = a.num * b.den - b.num * a.den;
  if (diff < 0n) return -1;
  if (diff > 0n) return 1;
  return 0;
}

export function equalsRational(a: Rational, b: Rational): boolean {
  return a.num === b.num && a.den === b.den;
}

export function formatRational(r: Rational): string {
  return r.den === 1n ? `${r.num}` : `${r.num}/${r.den}`;
}

/**
 * Normalize full-width characters commonly typed on Chinese mobile/desktop keyboards.
 */
export function normalizeMathInput(raw: string): string {
  return raw
    .trim()
    .replace(/[－−–—]/g, '-')
    .replace(/＋/g, '+')
    .replace(/[／÷]/g, '/')
    .replace(/×/g, '*')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/\s+/g, '');
}

export interface ParsedStudentNumber {
  value: Rational;
  isCanonicalSimplified: boolean;
}

/**
 * Parse a student or canonical numeric/fraction answer such as:
 * "-3/4", "12", "0.25", "-1.5"
 */
export function parseStudentRational(raw: string): ParsedStudentNumber | null {
  const cleaned = normalizeMathInput(raw);
  if (!cleaned) return null;

  // Integer: e.g. -5, 0, 12
  if (/^[+-]?\d+$/.test(cleaned)) {
    const num = BigInt(cleaned);
    const canonical = `${num}`;
    const withoutPlus = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
    return {
      value: makeRational(num, 1n),
      isCanonicalSimplified: withoutPlus === canonical || (num === 0n && withoutPlus === '0'),
    };
  }

  // Simple fraction: e.g. -3/4, 11/12
  const fracMatch = /^([+-]?\d+)\/([+-]?\d+)$/.exec(cleaned);
  if (fracMatch) {
    const rawNum = BigInt(fracMatch[1]);
    const rawDen = BigInt(fracMatch[2]);
    if (rawDen === 0n) return null;
    const reduced = makeRational(rawNum, rawDen);
    // Canonical simplified fraction has positive denominator > 1 and gcd(|rawNum|, rawDen) === 1
    const isSimplified =
      rawDen > 1n &&
      gcdBigInt(rawNum, rawDen) === 1n &&
      !fracMatch[1].startsWith('+') &&
      !fracMatch[2].startsWith('+');
    return {
      value: reduced,
      isCanonicalSimplified: isSimplified,
    };
  }

  // Finite decimal: e.g. 0.5, -1.25
  const decMatch = /^([+-]?)(\d+)\.(\d+)$/.exec(cleaned);
  if (decMatch) {
    const sign = decMatch[1] === '-' ? -1n : 1n;
    const intPart = BigInt(decMatch[2]);
    const fracStr = decMatch[3];
    const scale = 10n ** BigInt(fracStr.length);
    const fracPart = BigInt(fracStr);
    const num = sign * (intPart * scale + fracPart);
    return {
      value: makeRational(num, scale),
      // Decimals are valid numbers, though if a question explicitly requires fraction form
      // callers can inspect raw string or `require_simplified`.
      isCanonicalSimplified: true,
    };
  }

  return null;
}

/**
 * Recursive-descent evaluator for rational arithmetic expressions with optional variables.
 * Grammar:
 *   Expr   := Term (('+' | '-') Term)*
 *   Term   := Factor (('*' | '/') Factor)*
 *   Factor := ('+' | '-') Factor | '(' Expr ')' | Number | Identifier
 */
export function evaluateRationalExpr(
  rawExpr: string,
  vars: Readonly<Record<string, Rational>> = {},
): Rational {
  const src = normalizeMathInput(rawExpr);
  let pos = 0;

  function peek(): string {
    return pos < src.length ? src[pos] : '';
  }

  function consume(expected?: string): string {
    const ch = src[pos] ?? '';
    if (expected !== undefined && ch !== expected) {
      throw new Error(`Expected '${expected}' at position ${pos} in "${rawExpr}", got '${ch}'`);
    }
    pos += 1;
    return ch;
  }

  function parseExpr(): Rational {
    let acc = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rhs = parseTerm();
      acc = op === '+' ? addRational(acc, rhs) : subRational(acc, rhs);
    }
    return acc;
  }

  function parseTerm(): Rational {
    let acc = parseFactor();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const rhs = parseFactor();
      acc = op === '*' ? mulRational(acc, rhs) : divRational(acc, rhs);
    }
    return acc;
  }

  function parseFactor(): Rational {
    const ch = peek();
    if (ch === '+') {
      consume('+');
      return parseFactor();
    }
    if (ch === '-') {
      consume('-');
      return negRational(parseFactor());
    }
    if (ch === '(') {
      consume('(');
      const inner = parseExpr();
      consume(')');
      return inner;
    }
    if (/\d/.test(ch)) {
      let digits = '';
      while (/\d/.test(peek())) {
        digits += consume();
      }
      if (peek() === '.') {
        consume('.');
        let fracDigits = '';
        while (/\d/.test(peek())) {
          fracDigits += consume();
        }
        if (!fracDigits) {
          throw new Error(`Malformed decimal literal in "${rawExpr}"`);
        }
        const scale = 10n ** BigInt(fracDigits.length);
        return makeRational(BigInt(digits) * scale + BigInt(fracDigits), scale);
      }
      return makeRational(BigInt(digits), 1n);
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let ident = '';
      while (/[a-zA-Z0-9_]/.test(peek())) {
        ident += consume();
      }
      const val = vars[ident];
      if (!val) {
        throw new Error(`Unknown variable '${ident}' in expression "${rawExpr}"`);
      }
      return val;
    }
    throw new Error(`Unexpected token '${ch}' at position ${pos} in "${rawExpr}"`);
  }

  const result = parseExpr();
  if (pos < src.length) {
    throw new Error(`Unexpected trailing characters '${src.slice(pos)}' in "${rawExpr}"`);
  }
  return result;
}
