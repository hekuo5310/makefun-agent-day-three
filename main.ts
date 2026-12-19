// Agent stuck on day three: deadpan status update, one sentence.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Escalation in three beats: the five-minute task became load-bearing,
// grew a roadmap, and now schedules meetings with its own agent.
// Revised: deadpan "Day three update" opener, no exclamation.
const entry =
  'Day three update: the five-minute task is now load-bearing, has its ' +
  'own roadmap, and just asked me for a status meeting.';

const cap = 160;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
