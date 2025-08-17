import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import Navbar from "../Components/Navbar";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [idCard, setIdCard] = useState(null);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Basic check for college email
    if (!email.endsWith("@yourcollege.edu")) {
      setError("Please use your official college email address.");
      return;
    }

    // Require ID upload
    if (!idCard) {
      setError("Please upload your student ID card.");
      return;
    }

    try {
      // Django API expects username + password
      const res = await fetch("http://127.0.0.1:8000/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: email, // using email as username
          password: password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Save token to localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);

        // Redirect to profile
        navigate("/profile");
      } else {
        setError(
          data.non_field_errors
            ? data.non_field_errors[0]
            : "Login failed. Try again."
        );
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-300 to-blue-400">
      {/* <Navbar /> Navbar always visible */}

      <div className="flex items-center justify-center px-4 py-10">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
          <h2 className="text-xl font-bold text-center mb-6">
            Only Verified Students Can Log In
          </h2>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <form onSubmit={handleLogin} className="space-y-4">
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

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Upload ID Card (JPG, PNG, PDF){" "}
                <span className="text-red-500">*</span>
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16V4m0 0l-4 4m4-4l4 4M17 8h6M17 8v6m0-6l4 4"
                  />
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
              {idCard && (
                <p className="text-xs text-green-600 mt-1">✔ {idCard.name}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Log In
            </button>
          </form>

          {/* Register Redirect */}
          <p className="text-sm text-center mt-4">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-blue-600 cursor-pointer hover:underline"
            >
              Register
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

export default Login;
