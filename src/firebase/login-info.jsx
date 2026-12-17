// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLrJlMlak4GYjNYxVTl41ocpMZydHz-IA",
  authDomain: "joshua-internship2.firebaseapp.com",
  projectId: "joshua-internship2",
  storageBucket: "joshua-internship2.firebasestorage.app",
  messagingSenderId: "1064702787090",
  appId: "1:1064702787090:web:133ad0ab6cbfa91fd8a2cb",
  measurementId: "G-4G133XHN3D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Add this to the bottom of login-info.jsx
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default auth;