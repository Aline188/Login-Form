import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-yellow-700 hover:text-yellow-600">
          MyApp
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link to="/service" className="hover:text-yellow-700 transition">
            Service
          </Link>
          <Link to="/contact" className="hover:text-yellow-700 transition">
            Contact
          </Link>
          {isLoggedIn && (
            <Link to="/image" className="hover:text-yellow-700 transition">
              Image
            </Link>
          )}
          
          {isLoggedIn ? (
            <>
              <Link to="/home" className="hover:text-yellow-700 transition">
                Home
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="hover:text-yellow-700 transition">
                Login
              </Link>
              <Link to="/register" className="hover:text-yellow-700 transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
