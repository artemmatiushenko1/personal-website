import 'server-only';
import { doc, getDoc } from '@firebase/firestore';
import { db } from '../config/firebase';

const CODE_FORMAT = /^[A-Z0-9-]{4,32}$/;

// Lets you see the page in development without adding anything to Firestore
const SAMPLE = {
  recipient: 'Anna',
  session: 'One photo session',
  expiresAt: '2099-12-31',
};
const SAMPLES = {
  SAMPLE,
  'SAMPLE-USED': { ...SAMPLE, usedAt: '2026-12-01' },
  'SAMPLE-EXPIRED': { ...SAMPLE, expiresAt: '2026-01-31' },
};

const getStatus = ({ expiresAt, usedAt }) => {
  if (usedAt) return 'used';

  // en-CA formats as YYYY-MM-DD, so the dates compare as text
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Kyiv',
  }).format(new Date());

  return expiresAt < today ? 'expired' : 'valid';
};

/**
 * Reads a certificate from the `gifts` collection, where the document ID is
 * the code. All fields are strings, and dates are written as YYYY-MM-DD:
 * recipient, session, issuedAt, expiresAt, usedAt (added after the shoot).
 *
 * @returns the certificate, or null if there is none with this code
 */
export const getGift = async (rawCode) => {
  const code = rawCode.toUpperCase();
  if (!CODE_FORMAT.test(code)) return null;

  let data;
  if (process.env.NODE_ENV === 'development' && SAMPLES[code]) {
    data = SAMPLES[code];
  } else {
    // Errors are not caught, so an outage never looks like an invalid gift
    const snapshot = await getDoc(doc(db, 'gifts', code));
    if (!snapshot.exists()) return null;
    data = snapshot.data();
  }

  const { recipient, session, expiresAt, usedAt } = data;
  return { code, recipient, session, expiresAt, usedAt, status: getStatus(data) };
};
