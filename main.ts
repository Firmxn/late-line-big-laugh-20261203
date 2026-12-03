import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'My dog staged a hostage standoff with my left shoe.',
  'utf8',
);
