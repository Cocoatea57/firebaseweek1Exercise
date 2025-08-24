// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaAph_k772KMunctZckXB9Bn64bpTmQKE",
  authDomain: "gen-30-eecb9.firebaseapp.com",
  projectId: "gen-30-eecb9",
  storageBucket: "gen-30-eecb9.firebasestorage.app",
  messagingSenderId: "749957976953",
  appId: "1:749957976953:web:4dd85c4c5f854e5740d5a8",
  measurementId: "G-MLM7B240HD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const db = getFirestore(app);

export {db}