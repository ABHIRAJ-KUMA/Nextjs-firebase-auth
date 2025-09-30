import { signOut } from "firebase/auth";

// Add this temporary function to reset auth state
const resetAuthState = async () => {
  try {
    await signOut(auth);
    console.log("Auth state reset");
  } catch (error) {
    console.error("Error resetting auth:", error);
  }
};

// Call this before your auth attempts if needed
// await resetAuthState();