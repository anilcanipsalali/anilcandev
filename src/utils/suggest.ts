const distance = (a: string, b: string): number => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        next[j - 1] + 1,
        row[j] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length];
};

// The closest name, unless it would take rewriting much of the word.
export const suggest = (input: string, names: string[]): string | null => {
  const limit = input.length > 4 ? 2 : 1;
  if (input.length < 2 || input.length > 20) return null;
  const [best] = names
    .map((name) => ({ name, cost: distance(input, name) }))
    .sort((a, b) => a.cost - b.cost);
  return best && best.cost <= limit ? best.name : null;
};
