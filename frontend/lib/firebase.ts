// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    User,
} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAom58-XFC4yvjYiaIiPYpoilRVgB5E29g",
    authDomain: "temp-bfe41.firebaseapp.com",
    projectId: "temp-bfe41",
    storageBucket: "temp-bfe41.firebasestorage.app",
    messagingSenderId: "164107786597",
    appId: "1:164107786597:web:1196da6cf28a5b6ed4e98c",
    measurementId: "G-WWR6RHF1CY"
};

// Initialize Firebase (prevent multiple initializations)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Google Sign-In function
export async function signInWithGoogle() {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        return {
            success: true,
            user: {
                uid: user.uid,
                name: user.displayName || "User",
                email: user.email || "",
                photoURL: user.photoURL,
            },
        };
    } catch (error: any) {
        console.error("Google Sign-In Error:", error);
        return {
            success: false,
            error: error.message || "Failed to sign in with Google",
        };
    }
}

// Sign out function
export async function signOutUser() {
    try {
        await firebaseSignOut(auth);
        return { success: true };
    } catch (error: any) {
        console.error("Sign Out Error:", error);
        return { success: false, error: error.message };
    }
}

// Auth state observer
export function onAuthChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
}

// Export auth instance for direct access if needed
export { auth };