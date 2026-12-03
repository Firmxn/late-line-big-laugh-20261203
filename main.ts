import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'My neighbor’s parrot learned my alarm tone and I snoozed the wrong bird.',
  'utf8',
);
