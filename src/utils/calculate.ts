// Evaluates + - * / ** and parentheses. Returns null if it is not valid math.
export const calculate = (expression: string): number | null => {
  const source = expression.replace(/\s+/g, ' ').trim();
  if (!/^[0-9+\-*/(). ]+$/.test(source)) return null;

  const tokens = source.match(/\d+\.?\d*|\.\d+|\*\*|[+\-*/().]/g) ?? [];
  let position = 0;

  const take = (...expected: string[]): string | undefined =>
    expected.includes(tokens[position]) ? tokens[position++] : undefined;

  const sum = (): number => {
    let value = product();
    for (let op = take('+', '-'); op; op = take('+', '-')) {
      const right = product();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  };

  const product = (): number => {
    let value = unary();
    for (let op = take('*', '/'); op; op = take('*', '/')) {
      const right = unary();
      value = op === '*' ? value * right : value / right;
    }
    return value;
  };

  const unary = (): number => {
    const sign = take('+', '-');
    if (sign) return sign === '-' ? -unary() : unary();
    const base = primary();
    return take('**') ? base ** unary() : base;
  };

  const primary = (): number => {
    if (take('(')) {
      const value = sum();
      if (!take(')')) throw new SyntaxError('Missing )');
      return value;
    }
    const token = tokens[position++];
    if (!token || !/\d/.test(token)) throw new SyntaxError('Expected number');
    return Number(token);
  };

  try {
    const value = sum();
    if (position !== tokens.length) return null;
    // Hide binary rounding noise: 0.1 + 0.2 is 0.3
    return Number.isInteger(value) ? value : Number(value.toPrecision(15));
  } catch {
    return null;
  }
};
