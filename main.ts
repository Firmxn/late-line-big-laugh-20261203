import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'I left early, but my keys filed a missing-person report against my couch cushions.',
  'utf8',
);
