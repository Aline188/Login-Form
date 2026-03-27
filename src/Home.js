import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
   <div className="flex items-center justify-center min-h-screen bg-gray-800">
  <div className="bg-gray-900 p-8 rounded-lg shadow-lg text-center w-96">
    <h2 className="text-3xl font-bold mb-4 text-yellow-700">Welcome Home!</h2>
    ...

        <p className="text-gray-600 mb-6">You are now logged in.</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;
