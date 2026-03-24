
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBcz0lDFIVUhXf8bBxv9HeL-RFgvY9Bm_A",
  authDomain: "bidprompt-f7110.firebaseapp.com",
  projectId: "bidprompt-f7110",
  storageBucket: "bidprompt-f7110.firebasestorage.app",
  messagingSenderId: "373669378096",
  appId: "1:373669378096:web:4b28f0739c76ead82a95f5",
  measurementId: "G-2HWFLKFSXL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
