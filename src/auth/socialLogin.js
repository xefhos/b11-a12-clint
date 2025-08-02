// src/auth/socialLogin.js
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import axios from "axios";

export const googleSignIn = async () => {
  const provider = new GoogleAuthProvider();

  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // 🔄 Save user to DB (optional: check if user already exists on backend)
  await axios.post("https://b11-a12-server-1.onrender.com/users", {
    name: user.displayName,
    email: user.email,
    image: user.photoURL,
    role: "user",
  });

  // 🔐 Get JWT
  const tokenRes = await axios.post("https://b11-a12-server-1.onrender.com/jwt", {
    email: user.email,
  });

  localStorage.setItem("access_token", tokenRes.data.token);
  return user;
};
