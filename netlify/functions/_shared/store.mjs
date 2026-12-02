import { getStore } from '@netlify/blobs';
import { mergeMatches } from './normalize.mjs';

const KEY = 'latest';
const ARCHIVE_KEY = 'archive';
const store = () => getStore({ name: 'newkankasitle-ea', consistency: 'strong' });

export async function readSnapshot() {
  return await store().get(KEY, { type: 'json' });
}

export async function saveSnapshot(snapshot) {
  const storage = store();
  await storage.setJSON(KEY, snapshot);
  if (Array.isArray(snapshot.matches) && snapshot.matches.length) {
    // Only EA-delivered matches are archived. EA gives at most 10 recent matches.
    const oldArchive = await storage.get(ARCHIVE_KEY, { type: 'json' });
    const archive = mergeMatches(oldArchive, snapshot.matches);
    await storage.setJSON(ARCHIVE_KEY, archive);
  }
}
