
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAv8IWAn8GvGQQiRM-OKP8pMtxrRUTflq4",
  authDomain: "pitchcraft-2fd07.firebaseapp.com",
  projectId: "pitchcraft-2fd07",
  storageBucket: "pitchcraft-2fd07.firebasestorage.app",
  messagingSenderId: "845232839919",
  appId: "1:845232839919:web:0c6ca1a2722cadb316cf1a",
  measurementId: "G-MEXTV8VC22"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app); // 👈 



export { auth, googleProvider, db }; 
export default app
