// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDGBeLuiKhxBJ1B3OJ60DaI1jQR49rrHxY",
  authDomain: "e-commerce-51c81.firebaseapp.com",
  projectId: "e-commerce-51c81",
  storageBucket: "e-commerce-51c81.firebasestorage.app",
  messagingSenderId: "544970824352",
  appId: "1:544970824352:web:f303ebed2650ed5fa6c7c5",
  measurementId: "G-1HFNRTFN0D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };