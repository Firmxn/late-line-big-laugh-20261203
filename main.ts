import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'I was ready on time, then I spent 15 minutes looking for the glasses I was already wearing.',
  'utf8',
);
