
import { auth } from "../Database";
import { signOut } from "firebase/auth";
import { redirect } from "react-router-dom";

export async function signOutAction() {
  try {
    await signOut(auth);
    return redirect("/");
  } catch (error) {
    console.error("Sign out error:", error);
    throw new Error("Failed to sign out");
  }
}