import snapshotJson from '../data/scholarMetrics.json';

export interface AcademicMetricsSnapshot {
  source: string;
  orcid: string;
  openalexId: string;
  citedByCount: number;
  hIndex: number;
  i10Index: number;
  worksCount: number;
  updatedAt: string;
  citationsByDoi: Record<string, number>;
}

export const INITIAL_METRICS: AcademicMetricsSnapshot =
  snapshotJson as AcademicMetricsSnapshot;

export function normalizeDoi(raw?: string): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, '')
    .replace(/^doi:\s*/, '')
    .replace(/\/+$/, '');
}
