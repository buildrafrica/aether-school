import { db } from './firebase';
import { collection, addDoc, getDocs, orderBy, query, Timestamp } from 'firebase/firestore';

export type WaitlistEntry = {
  id: string;
  email: string;
  submittedAt: Date;
};

export const addToWaitlist = async (email: string): Promise<void> => {
  try {
    await addDoc(collection(db, 'waitlist'), {
      email: email,
      submittedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error adding document: ', error);
    throw new Error('Could not add to waitlist.');
  }
};

export const getWaitlist = async (): Promise<WaitlistEntry[]> => {
  try {
    const q = query(collection(db, 'waitlist'), orderBy('submittedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const waitlist: WaitlistEntry[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      waitlist.push({
        id: doc.id,
        email: data.email,
        submittedAt: (data.submittedAt as Timestamp).toDate(),
      });
    });
    return waitlist;
  } catch (error) {
    console.error('Error getting documents: ', error);
    return [];
  }
};
