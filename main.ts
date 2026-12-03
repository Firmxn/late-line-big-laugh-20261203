import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  `${outputDir}/entry.txt`,
  'I left early, but my keys filed a missing-person report against my couch cushions.',
  'utf8',
);
