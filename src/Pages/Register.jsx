import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import Navbar from "../Components/Navbar";

function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [idCard, setIdCard] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.endsWith("@yourcollege.edu")) {
      alert("Please use your official college email address.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!idCard) {
      alert("Please upload your student ID card.");
      return;
    }

    alert("Registration successful! Your account will be verified by the admin.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-300 to-blue-400">
      {/* <Navbar /> Navbar always visible */}

      <div className="flex items-center justify-center px-4 py-10">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
          <h2 className="text-xl font-bold text-center mb-6">
            Register as a Verified Student
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="name@yourcollege.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="********"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Upload ID Card (JPG, PNG, PDF) <span className="text-red-500">*</span>
              </label>
              <label
                htmlFor="id-card-upload"
                className="mt-1 flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 cursor-pointer hover:border-blue-500 transition"
              >
                <svg
                  className="w-8 h-8 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0l-4 4m4-4l4 4M17 8h6M17 8v6m0-6l4 4" />
                </svg>
                <span className="text-sm text-gray-500 mt-1">
                  Drag & drop or click to browse
                </span>
                <input
                  id="id-card-upload"
                  type="file"
                  accept=".jpg,.png,.pdf"
                  className="hidden"
                  onChange={(e) => setIdCard(e.target.files[0])}
                />
              </label>
              {idCard && <p className="text-xs text-green-600 mt-1">✔ {idCard.name}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Register
            </button>
          </form>

          {/* Login Redirect */}
          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-600 cursor-pointer hover:underline"
            >
              Log in
            </span>
          </p>
          <p className="text-xs text-gray-500 text-center mt-2">
            Your ID will be verified by admin before approval.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
