// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDZckFI0GdxXWWLF9CPsgJFLjF83gzyugI",
    authDomain: "web-app-4d896.firebaseapp.com",
    projectId: "web-app-4d896",
    storageBucket: "web-app-4d896.firebasestorage.app",
    messagingSenderId: "423664459361",
    appId: "1:423664459361:web:61096f6d1ccde62ecb5420",
    measurementId: "G-S36B0NDE4E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Create Auth instance
const auth = getAuth(app);

// ✅ Create Google provider instance
const provider = new GoogleAuthProvider();

// ✅ Export both so you can import in other files
export { auth, provider };