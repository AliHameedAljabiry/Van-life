import { initializeApp } from "firebase/app";

import { 
    getFirestore,
    getDocs,
    collection 
} from "firebase/firestore/lite"

import { 
    getAuth 
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAVQdMRJMvkr1OhRQt_63V8vj2sstr_1hg",
  authDomain: "vanlife-ccba3.firebaseapp.com",
  projectId: "vanlife-ccba3",
  storageBucket: "vanlife-ccba3.appspot.com",
  messagingSenderId: "673995429292",
  appId: "1:673995429292:web:3926cc7aa7a8868e8ed609"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth}

//get vans from database 
export const getVans = async () => {
  const vanSnapshot = await getDocs(collection(db, 'vans'));
  const vans = vanSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  console.log(vans)
  return vans;
};

