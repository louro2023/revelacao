import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  projectId: 'charevelacao-b996b',
  databaseURL: 'https://charevelacao-b996b-default-rtdb.firebaseio.com',
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
