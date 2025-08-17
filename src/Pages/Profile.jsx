import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { authFetch } from "../utils/api";

function Profile() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProtected() {
      const res = await authFetch("/protected/", { method: "GET" });

      if (res.status === 401) {
        // Unauthorized → redirect to login
        navigate("/login");
        return;
      }

      const data = await res.json();
      setMessage(data.message);
      setLoading(false);
    }

    fetchProtected();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex justify-center items-center h-[80vh]">
        <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md text-center">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-4">Profile</h2>
              <p className="mb-4">{message}</p>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
