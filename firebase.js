
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBmql2rdSYXxkZgzP0MXAZYA4ITaz2qrgw",
  authDomain: "guruvio-b5682.firebaseapp.com",
  projectId: "guruvio-b5682",
  storageBucket: "guruvio-b5682.firebasestorage.app",
  messagingSenderId: "475097497365",
  appId: "1:475097497365:web:cae7cfb561aaa9758f731c"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const OWNER_UID = "jgZQBLEm1STwSabH2XwqvoO5XrJ2";
