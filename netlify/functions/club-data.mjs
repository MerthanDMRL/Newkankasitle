import { readSnapshot, saveSnapshot } from './_shared/store.mjs';
import { fetchEAData } from './_shared/ea.mjs';

const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
});

export default async (request) => {
  if (request.method !== 'GET') return json({ ok: false, message: 'Method not allowed' }, 405);
  let previous = null;
  try {
    previous = await readSnapshot();
  } catch (error) {
    console.warn('Blobs read failed:', error);
  }
  // Only perform a live fetch on first deploy, or a refresh request after
  // a 10-minute cooldown. The scheduled function handles normal updates.
  const url = new URL(request.url);
  const wantsRefresh = url.searchParams.get('refresh') === '1';
  const age = previous?.fetchedAt ? Date.now() - new Date(previous.fetchedAt).getTime() : Infinity;
  const shouldSync = !previous || (wantsRefresh && age >= 10 * 60_000);
  if (!shouldSync) return json({ ok: true, live: true, data: previous });
  try {
    const latest = await fetchEAData(previous);
    try {
      await saveSnapshot(latest);
    } catch (error) {
      console.error('Blobs save failed:', error);
      // Return fresh result even when cache writes are temporarily down.
    }
    return json({ ok: true, live: true, data: latest });
  } catch (error) {
    console.error('EA refresh failed:', error);
    if (previous) return json({ ok: true, live: true, stale: true, data: previous });
    return json({ ok: false, live: false, message: 'EA or Netlify storage is unavailable; no verified live snapshot yet.' }, 503);
  }
};
