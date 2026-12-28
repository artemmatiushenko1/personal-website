import 'server-only';
import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// A service account key, which has full access to the database. It is ignored
// by Git, and only /admin uses it, so it never leaves this computer.
const KEY_PATH = path.join(process.cwd(), 'firestore-key.json');

export const hasAdminKey = () => existsSync(KEY_PATH);

export const getAdminDb = () => {
  if (!hasAdminKey()) {
    throw new Error('Add firestore-key.json to the project folder first');
  }

  // The app outlives this module when the development server reloads it
  const app =
    getApps()[0] ??
    initializeApp({
      credential: cert(JSON.parse(readFileSync(KEY_PATH, 'utf8'))),
    });

  return getFirestore(app);
};
