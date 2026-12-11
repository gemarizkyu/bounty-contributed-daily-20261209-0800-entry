// Entry for make.fun's money-contributed bounty (Node 22, standard library only).
//
// The real entry is the list of bounties launched by this account: BOUNTY.json
// at the repository root names each one, and the house reads the money their
// counted entrants paid from make.fun's own database. This program's only job
// is to hand that list to the grader unchanged in meaning: it reads
// BOUNTY.json, checks its shape, drops duplicates, and writes the same
// {"bounties": [...]} document to the output directory. Nothing written here
// about the bounties is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BOUNTIES = 100;

// A bounty may be named by its page address, its bare slug, or its id.
const BOUNTY_REF = /^(https:\/\/make\.fun\/(bounty|c)\/)?[A-Za-z0-9][A-Za-z0-9_-]*$/;

function fail(message: string): never {
  console.error(`BOUNTY.json: ${message}`);
  process.exit(1);
}

function readBounties(path: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    fail(`could not be read as JSON (${(err as Error).message})`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail('must be a JSON object like {"bounties": ["https://make.fun/bounty/<slug>"]}');
  }
  const list = (parsed as Record<string, unknown>).bounties;
  if (!Array.isArray(list)) {
    fail('"bounties" must be an array of bounty addresses');
  }
  const seen = new Set<string>();
  const bounties: string[] = [];
  for (const item of list) {
    if (typeof item !== 'string' || !BOUNTY_REF.test(item.trim())) {
      fail(`"${String(item)}" is not a make.fun bounty address, slug, or id`);
    }
    const ref = item.trim();
    if (!seen.has(ref)) {
      seen.add(ref);
      bounties.push(ref);
    }
  }
  if (bounties.length > MAX_BOUNTIES) {
    fail(`names ${bounties.length} bounties; at most ${MAX_BOUNTIES} may be named`);
  }
  return bounties;
}

const bounties = readBounties(join(BOT_DIR, 'BOUNTY.json'));
if (bounties.length === 0) {
  // Not an error for the program, but the gate reads an empty list as an
  // invalid entry ($0.00 contributed): name a listed bounty before submitting.
  console.error('BOUNTY.json names no bounties yet; the entry cannot score until it does.');
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'BOUNTY.json'), `${JSON.stringify({ bounties }, null, 2)}\n`);
