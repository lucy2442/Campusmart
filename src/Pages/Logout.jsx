import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://127.0.0.1:8000/logout/", {
        method: "POST",
        headers: {
          Authorization: `Token ${token}`,
        },
      }).then(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <h2 className="text-xl font-semibold">Logging out...</h2>
    </div>
  );
};

export default Logout;
