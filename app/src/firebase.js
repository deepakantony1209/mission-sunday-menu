import { initializeApp } from 'firebase/app';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCqPbl9uR3QQ2Qtgr8TLUQ_V6bpMy1IGm8",
    authDomain: "mission-sunday-menu.firebaseapp.com",
    projectId: "mission-sunday-menu",
    storageBucket: "mission-sunday-menu.firebasestorage.app",
    messagingSenderId: "997572204968",
    appId: "1:997572204968:web:16dc89e8e6a46eb2cbe59d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Enable offline persistence for spotty stall connectivity
enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
        console.warn('Persistence failed: Multiple tabs open');
    } else if (err.code === 'unimplemented') {
        console.warn('Persistence not available in this browser');
    }
});

export default app;