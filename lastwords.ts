// lastwords.ts — the battery's final message, composed from invented parts.
//
// The joke is built as a tiny hostage negotiation: a setup that earns the
// threat, a threat that earns the twist, and a sign-off that keeps the
// voice (needy, a little spiteful, texting in lowercase) all the way down.

export type LastTextParts = {
  setup: string;
  threat: string;
  twist: string;
  signoff: string;
};

export const MAX_CHARS = 200;

const PARTS: LastTextParts = {
  setup: "i waited all day at 1% while you charged the earbuds first.",
  threat: "plug me in or the bali photos die with me.",
  twist: "this isn't a negotiation, it's a hostage situation.",
  signoff: "— your battery, 1% and petty",
};

// Join the parts in order, single spaces between sentences. The twist is
// deliberately last among the sentences so the punchline lands on the
// final words, with only the sign-off after it.
export function composeLastText(parts: LastTextParts = PARTS): string {
  return [parts.setup, parts.threat, parts.twist, parts.signoff].join(" ");
}

// The gate counts characters, not bytes, and refuses whitespace-only text.
// Keep the line honest: if a future edit ever pushes it past the budget,
// trim the sign-off first (the joke survives), then the setup's tail.
export function fitToBudget(line: string, budget: number = MAX_CHARS): string {
  const trimmed = line.trim();
  if ([...trimmed].length <= budget) return trimmed;
  const words = trimmed.split(/\s+/);
  while ([...words.join(" ")].length > budget && words.length > 1) {
    words.pop();
  }
  return words.join(" ");
}

export function validateLine(line: string): string[] {
  const issues: string[] = [];
  const chars = [...line];
  if (chars.length < 1) issues.push("empty line");
  if (chars.length > MAX_CHARS) issues.push(`too long: ${chars.length} chars`);
  if (line.trim().length === 0) issues.push("whitespace only");
  if (line.includes("\n")) issues.push("must be one line");
  return issues;
}

export function finalLine(): string {
  const line = fitToBudget(composeLastText());
  const issues = validateLine(line);
  if (issues.length > 0) {
    throw new Error(`invalid last text: ${issues.join("; ")}`);
  }
  return line;
}
