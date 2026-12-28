import { getDocsFromServer, collection } from '@firebase/firestore';
import { db } from '../config/firebase';

/**
 * Errors are not caught, so a failed connection stops the build instead of
 * publishing an empty portfolio. For the same reason it always asks the
 * server: `getDocs` returns an empty list when it is offline.
 */
export const getFirestoreRecords = async (collectionName) => {
  const { docs } = await getDocsFromServer(collection(db, collectionName));

  return docs.map((doc) => ({ ...doc.data(), id: doc.id }));
};

export const sendEmail = async (emailData) => {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailData),
    });

    const { sent } = await res.json();

    return sent;
  } catch (err) {
    console.error('Failed to send email:', err.message);
    return false;
  }
};
