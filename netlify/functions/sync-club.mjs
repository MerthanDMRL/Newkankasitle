import { readSnapshot, saveSnapshot } from './_shared/store.mjs';
import { fetchEAData } from './_shared/ea.mjs';

export default async () => {
  let previous = null;
  try { previous = await readSnapshot(); } catch (error) { console.warn('Cache read:', error); }
  try {
    const snapshot = await fetchEAData(previous);
    await saveSnapshot(snapshot);
    console.log(`EA sync succeeded: ${snapshot.fetchedAt}; warnings: ${snapshot.warnings.length}`);
  } catch (error) {
    console.error('EA sync failed; last snapshot retained:', error);
  }
};

// UTC, every 30 minutes on the published deployment.
export const config = { schedule: '*/30 * * * *' };
