import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'My GPS said I’d arrived at the office—my old one.',
  'utf8',
);
