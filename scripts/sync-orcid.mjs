import fs from 'node:fs';
import path from 'node:path';

const ORCID_ID = '0009-0002-9153-0228';
const CONTACT_EMAIL = 'tawale@ipk-gatersleben.de';
const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, 'src', 'data', 'scholarMetrics.json');
const PORTFOLIO_PATH = path.join(ROOT, 'src', 'data', 'portfolio.ts');

function normalizeDoi(raw) {
  if (!raw) return '';
  return String(raw)
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, '')
    .replace(/^doi:\s*/, '')
    .replace(/\/+$/, '');
}

function normalizeTitle(raw) {
  if (!raw) return '';
  return String(raw)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function readCuratedPublications() {
  const src = fs.readFileSync(PORTFOLIO_PATH, 'utf8');
  const dois = new Set();
  for (const match of src.matchAll(/doi:\s*['"]([^'"]+)['"]/g)) {
    const key = normalizeDoi(match[1]);
    if (key) dois.add(key);
  }
  const titles = new Set();
  const pubBlock = src.match(/export const publications:[\s\S]*?\n\];/);
  if (pubBlock) {
    for (const match of pubBlock[0].matchAll(
      /title:\s*\n?\s*(?:'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)")/g
    )) {
      const raw = (match[1] ?? match[2] ?? '').replace(/\\(['"])/g, '$1');
      const key = normalizeTitle(raw);
      if (key) titles.add(key);
    }
  }
  return { dois, titles };
}

function snapshotWithoutTimestamp(snap) {
  const { updatedAt: _ignored, ...rest } = snap;
  const sortedCitations = Object.fromEntries(
    Object.entries(rest.citationsByDoi ?? {}).sort(([a], [b]) =>
      a.localeCompare(b)
    )
  );
  return JSON.stringify({ ...rest, citationsByDoi: sortedCitations });
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': `ResearchProfileSync/1.0 (mailto:${CONTACT_EMAIL})`,
      ...headers,
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'));
  const { dois: curatedDois, titles: curatedTitles } = readCuratedPublications();
  const polite = `mailto=${encodeURIComponent(CONTACT_EMAIL)}`;

  const next = {
    ...existing,
    citationsByDoi: { ...(existing.citationsByDoi ?? {}) },
  };

  try {
    const author = await fetchJson(
      `https://api.openalex.org/authors/https://orcid.org/${ORCID_ID}?${polite}`
    );
    if (typeof author?.cited_by_count === 'number') {
      next.citedByCount = author.cited_by_count;
    }
    if (typeof author?.summary_stats?.h_index === 'number') {
      next.hIndex = author.summary_stats.h_index;
    }
    if (typeof author?.summary_stats?.i10_index === 'number') {
      next.i10Index = author.summary_stats.i10_index;
    }
    if (typeof author?.works_count === 'number') {
      next.worksCount = author.works_count;
    }
    if (typeof author?.id === 'string') {
      next.openalexId = author.id;
    }
  } catch (err) {
    console.warn('OpenAlex author lookup skipped:', err.message);
  }

  try {
    const payload = await fetchJson(
      `https://api.openalex.org/works?filter=author.orcid:${ORCID_ID}&per-page=50&sort=publication_year:desc&${polite}`
    );
    for (const work of payload?.results ?? []) {
      const doiKey = normalizeDoi(work.doi);
      if (doiKey && typeof work.cited_by_count === 'number') {
        next.citationsByDoi[doiKey] = work.cited_by_count;
      }
    }
  } catch (err) {
    console.warn('OpenAlex works lookup skipped:', err.message);
  }

  // Log any newly discovered ORCID works for manual review (never auto-published)
  const uncurated = [];
  try {
    const orcidData = await fetchJson(
      `https://pub.orcid.org/v3.0/${ORCID_ID}/works`,
      { Accept: 'application/json' }
    );
    for (const group of orcidData?.group ?? []) {
      const summaries = group['work-summary'] ?? [];
      const primary = summaries[0];
      const title = primary?.title?.title?.value?.trim();
      if (!title) continue;

      const groupDois = [];
      for (const summary of summaries) {
        for (const id of summary?.['external-ids']?.['external-id'] ?? []) {
          if (
            id['external-id-type']?.toLowerCase() === 'doi' &&
            (id['external-id-relationship'] ?? 'self').toLowerCase() === 'self'
          ) {
            const normalized = normalizeDoi(id['external-id-value']);
            if (normalized && !groupDois.includes(normalized)) {
              groupDois.push(normalized);
            }
          }
        }
      }

      if (groupDois.some((d) => curatedDois.has(d))) continue;
      if (groupDois.length === 0 && curatedTitles.has(normalizeTitle(title))) {
        continue;
      }

      const doiKey = groupDois[0] ?? null;
      const putCode = primary?.['put-code'];
      const key = (doiKey || `orcid:${putCode ?? normalizeTitle(title)}`)
        .replace(/[\s>]+/g, '-')
        .replace(/--+/g, '-')
        .replace(/^-|-$/g, '');
      const rawUrl = primary?.url?.value?.trim();
      const safeUrl =
        doiKey
          ? `https://doi.org/${doiKey}`
          : rawUrl && /^https?:\/\//i.test(rawUrl)
            ? rawUrl
            : null;

      uncurated.push({
        key,
        title,
        doi: doiKey,
        url: safeUrl,
        year: primary?.['publication-date']?.year?.value ?? null,
        journal: primary?.['journal-title']?.value?.trim() ?? null,
        type: primary?.type ?? null,
      });
    }
    if (uncurated.length > 0) {
      console.log(
        `New ORCID works pending manual review in src/data/portfolio.ts (${uncurated.length}):`
      );
      for (const item of uncurated) {
        console.log(`  - ${item.title} (${item.doi ?? 'no-doi'})`);
      }
    }
  } catch (err) {
    console.warn('ORCID works check skipped:', err.message);
  }

  if (process.env.ORCID_PENDING_OUT) {
    fs.writeFileSync(
      process.env.ORCID_PENDING_OUT,
      JSON.stringify(uncurated, null, 2) + '\n',
      'utf8'
    );
  }

  // Compare snapshot contents WITHOUT updatedAt so no-op runs don't trigger commits
  if (snapshotWithoutTimestamp(existing) === snapshotWithoutTimestamp(next)) {
    console.log('No citation or publication metric changes detected.');
    return;
  }

  next.updatedAt = new Date().toISOString().slice(0, 10);
  const sortedCitations = Object.fromEntries(
    Object.entries(next.citationsByDoi).sort(([a], [b]) => a.localeCompare(b))
  );
  next.citationsByDoi = sortedCitations;

  fs.writeFileSync(OUT_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8');
  console.log(
    `Updated scholarMetrics.json: ${next.citedByCount} citations, h-index ${next.hIndex}, i10-index ${next.i10Index}.`
  );
}

main();
