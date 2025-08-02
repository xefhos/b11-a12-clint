import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { app } from "../../firebase/firebase.config";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate("/");
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("Google user:", user);
      alert("Google login successful!");
      navigate("/");
    } catch (error) {
      alert("Google login failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FBF5DD] px-6 py-12">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-xl rounded-3xl overflow-hidden border border-[#A6CDC6]">
        {/* Left side image */}
        <div className="hidden md:flex md:w-1/2 bg-[#A6CDC6] items-center justify-center p-8">
          <img
            src="https://i.postimg.cc/XqmFFZP2/Happy-Pets-portrait-custom-pet-portrait-AI-digital-print-for-instant-download-Dog-Portraits-Cat-Port.jpg"
            alt="Login Illustration"
            className="w-full max-w-sm object-contain rounded-xl"
          />
        </div>

        {/* Right side form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-[#16404D] mb-6 text-center">
            Welcome Back 🐾
          </h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#DDA853] text-white py-3 rounded-xl hover:bg-[#c48b3d] transition"
            >
              Login
            </button>
          </form>

          {/* Google Sign In Button */}
          <div className="mt-6 text-center">
            <p className="text-[#16404D] mb-3">Or login with</p>
            <button
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-3 w-full border border-[#A6CDC6] rounded-xl py-3 hover:bg-[#A6CDC6]/10 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-[#16404D] font-medium">Continue with Google</span>
            </button>
          </div>

          <p className="mt-6 text-center text-[#16404D]">
            Don't have an account?{" "}
            <Link to="/auth/register" className="text-[#A6CDC6] hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
