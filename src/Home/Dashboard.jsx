import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { FaUserCircle } from "react-icons/fa";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) setUser(currentUser);
      else navigate("/");
    });
    return () => unsubscribe();
  }, [navigate]);

  // Logout
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  // Navigate to Create Pitch
  const navigatingDashboard = () => {
    navigate("/createpitch");
  };

  return (
    <>
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800">
    
      <nav className="bg-white shadow-md border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-indigo-600 tracking-wide">
          PitchCraft Dashboard
        </h2>

        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer px-3 py-2 bg-gray-100 rounded-lg"
            onClick={() => setShowMenu(!showMenu)}
          >
            <span className="font-medium text-gray-700">
              {user?.displayName || "User"}
            </span>
            <FaUserCircle size={28} color="#4B5563" />
          </div>

          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white shadow-md border border-gray-200 rounded-lg w-40 z-10">
       
              <button
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

    
      <main className="flex flex-col justify-center items-center flex-grow px-4 py-10">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md border border-gray-200 p-10 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-700 mb-3">
            Welcome, {user?.displayName?.split(" ")[0] || "User"} 
          </h1>
          <p className="text-gray-600 mb-8 text-base">
            You are successfully logged in to your PitchCraft dashboard.
          </p>

          <button
            onClick={navigatingDashboard}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-indigo-600 text-white text-lg font-semibold transition"
          >
            Create New Pitch
          </button>
        </div>
      </main>

    
      <footer className="py-4 text-center text-sm text-gray-500 border-t border-gray-200">
        © 2025 PitchCraft. All rights reserved.
      </footer>
    </div>
    </>
  );
}
