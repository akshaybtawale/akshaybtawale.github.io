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

function readCuratedDois() {
  const src = fs.readFileSync(PORTFOLIO_PATH, 'utf8');
  const set = new Set();
  for (const match of src.matchAll(/doi:\s*['"]([^'"]+)['"]/g)) {
    const key = normalizeDoi(match[1]);
    if (key) set.add(key);
  }
  return set;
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
  const curatedDois = readCuratedDois();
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
  try {
    const orcidData = await fetchJson(
      `https://pub.orcid.org/v3.0/${ORCID_ID}/works`,
      { Accept: 'application/json' }
    );
    const uncurated = [];
    for (const group of orcidData?.group ?? []) {
      const summary = group['work-summary']?.[0];
      const title = summary?.title?.title?.value?.trim();
      if (!title) continue;
      const doiEntry = summary?.['external-ids']?.['external-id']?.find(
        (id) => id['external-id-type']?.toLowerCase() === 'doi'
      );
      const doiKey = normalizeDoi(doiEntry?.['external-id-value']);
      if (doiKey && curatedDois.has(doiKey)) continue;
      uncurated.push({ title, doi: doiKey || 'no-doi' });
    }
    if (uncurated.length > 0) {
      console.log(
        `New ORCID works pending manual review in src/data/portfolio.ts (${uncurated.length}):`
      );
      for (const item of uncurated) {
        console.log(`  - ${item.title} (${item.doi})`);
      }
    }
  } catch (err) {
    console.warn('ORCID works check skipped:', err.message);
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
