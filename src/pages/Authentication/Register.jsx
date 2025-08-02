import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { app } from "../../firebase/firebase.config";
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Create user with email/password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update profile with name and photo URL
      await updateProfile(user, {
        displayName: name,
        photoURL: photo || null,
      });

      // TODO: Save user to backend if needed

      alert("Registration successful!");
      navigate("/"); // Redirect after success
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("Google user:", user);

      // TODO: Save user to backend if needed

      alert("Google sign-in successful!");
      navigate("/");
    } catch (error) {
      alert("Google sign-in failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FBF5DD] px-6 py-12">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-xl rounded-3xl overflow-hidden border border-[#A6CDC6]">
        {/* Left side image */}
        <div className="hidden md:flex md:w-1/2 bg-[#A6CDC6] items-center justify-center p-8">
          <img
            src="https://i.postimg.cc/XqmFFZP2/Happy-Pets-portrait-custom-pet-portrait-AI-digital-print-for-instant-download-Dog-Portraits-Cat-Port.jpg"
            alt="Register Illustration"
            className="w-full max-w-sm object-contain rounded-xl"
          />
        </div>

        {/* Right side form */}
        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-4xl font-bold text-[#16404D] mb-6 text-center">Create an Account 🐶</h2>
          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Full Name</label>
              <input
                type="text"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Profile Image URL</label>
              <input
                type="text"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={photo}
                onChange={e => setPhoto(e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-[#16404D] font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full px-5 py-3 border rounded-xl bg-[#FDFBF3] focus:ring-2 focus:ring-[#A6CDC6] focus:outline-none"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#DDA853] text-white py-3 rounded-xl hover:bg-[#c48b3d] transition"
            >
              Register
            </button>
          </form>

          {/* Google Sign In Button */}
          <div className="mt-6 text-center">
            <p className="text-[#16404D] mb-3">Or register with</p>
            <button
              onClick={handleGoogleRegister}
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
            Already have an account?{" "}
            <Link to="/auth/login" className="text-[#A6CDC6] hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
