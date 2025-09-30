"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  Auth,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDrM-HRd5HiEMmU13QGZ6o69enpYAp1Jss",
  authDomain: "nextjs-firebase-auth-d6f73.firebaseapp.com",
  projectId: "nextjs-firebase-auth-d6f73",
  storageBucket: "nextjs-firebase-auth-d6f73.appspot.com",
  messagingSenderId: "950862540883",
  appId: "1:950862540883:web:531ec8fcfc44300afcd6a6",
  measurementId: "G-E4SSF5K4Y7",
};
const app = initializeApp(firebaseConfig);
const auth: Auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export default function Home() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const getFirebaseErrorMessage = (error: unknown): string => {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case "auth/invalid-credential":
          return "Invalid email or password. Please check your credentials.";
        case "auth/invalid-email":
          return "Invalid email address";
        case "auth/user-disabled":
          return "This account has been disabled";
        case "auth/user-not-found":
          return "No account found with this email";
        case "auth/wrong-password":
          return "Incorrect password";
        case "auth/email-already-in-use":
          return "An account with this email already exists";
        case "auth/weak-password":
          return "Password should be at least 6 characters";
        case "auth/too-many-requests":
          return "Too many attempts. Please try again later";
        default:
          return error.message || "An unexpected error occurred";
      }
    }
    return "An unexpected error occurred";
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      setLoading(false);
      return;
    }

    if (!isLogin && password.length < 6) {
      setMessage("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("Successfully signed in!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("Account created successfully!");
      }

      router.push("/dashboard");
    } catch (error: unknown) {
      setMessage(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (): Promise<void> => {
    if (!email) {
      setMessage("Please enter your email address first.");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Check your inbox.");
    } catch (error: unknown) {
      setMessage(getFirebaseErrorMessage(error));
    }
  };

  const handleGoogleSignIn = async (): Promise<void> => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      setMessage("Signed in with Google successfully!");
      router.push("/dashboard");
    } catch (error: unknown) {
      setMessage(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome to Trust Inn..
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Sign in or create an account to access your personalized dashboard
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-center mb-6">
            {isLogin ? "Sign In" : "Create Account"}
          </h2>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (message) setMessage("");
              }}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (message) setMessage("");
              }}
              required
              minLength={isLogin ? 1 : 6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder={
                isLogin
                  ? "Enter your password"
                  : "Create a password (min. 6 characters)"
              }
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-colors"
          >
            {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
          </button>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-colors"
          >
            {loading ? "Connecting..." : "Continue with Google"}
          </button>

          <div className="flex flex-col gap-2 text-sm text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
                setPassword("");
              }}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
            </button>

            {isLogin && (
              <button
                type="button"
                onClick={handleResetPassword}
                className="text-red-600 hover:text-red-800 font-medium transition-colors"
              >
                Forgot your password?
              </button>
            )}
          </div>

          {message && (
            <div
              role="alert"
              aria-live="polite"
              className={`p-3 rounded-md text-sm ${
                (message.toLowerCase().includes("error") ||
                message.includes("invalid") ||
                message.includes("incorrect") ||
                message.includes("not found")) &&
                !message.includes("create your account") &&
                !message.includes("check your inbox")
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-green-50 text-green-700 border border-green-200"
              }`}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}