import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'My GPS got me to the parking lot on time—at my old job.',
  'utf8',
);
