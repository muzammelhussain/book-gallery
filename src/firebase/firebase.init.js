// Do not send firebase config to repo
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8veJ9pBIPJ91Vb47j6UdfPBOY_R9vhz0",
  authDomain: "book-gallery-38ed5.firebaseapp.com",
  projectId: "book-gallery-38ed5",
  storageBucket: "book-gallery-38ed5.firebasestorage.app",
  messagingSenderId: "651110632375",
  appId: "1:651110632375:web:a8337bb0daf8656a2e3632",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
