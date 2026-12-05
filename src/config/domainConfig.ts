/**
 * PipelineLab — domain identity & feature configuration.
 * Centralizes brand + feature metadata so the studio can be re-skinned
 * without touching component logic. This file is the "fingerprint" that
 * distinguishes PipelineLab from sibling AI/ML projects.
 */
export const domainConfig = {
  appName: 'PipelineLab',
  tagline: 'Visual machine-learning pipeline studio',
  domain: 'ml-pipeline',
  accent: {
    primary: '#256a44',
    primaryContainer: '#8fd6a8',
    surface: '#f7fbf3',
  },
  engine: 'TorchJS',
  storage: 'PostgreSQL + Drizzle + S3',
  features: [
    'Node canvas',
    'TorchJS engine',
    'CSV ingest (papaparse)',
    'S3 artifact export',
    'Run history',
  ],
  nodeCatalog: [
    { type: 'Source', desc: 'CSV / JSON / inline data source nodes' },
    { type: 'Transform', desc: 'Normalize, scale, encode, split' },
    { type: 'Model', desc: 'TorchJS trainer & evaluator nodes' },
    { type: 'Export', desc: 'Model + artifact export to S3' },
  ],
} as const;
