import React, { useState } from "react";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
const Createpitch = () => {
    
  const [ideaData, setIdeaData] = useState({
    startupName: "",
    ideaSummary: "",
    category: "",
    pitchTone: "",
  });
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setIdeaData({ ...ideaData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const ideaRef = await addDoc(collection(db, "pitchData"), {
        startupName: ideaData.startupName,
        ideaSummary: ideaData.ideaSummary,
        category: ideaData.category,
        pitchTone: ideaData.pitchTone,
        createdAt: serverTimestamp(),
      });

      console.log("New Startup Idea ID:", ideaRef.id);
      alert("Your idea has been saved successfully!");

      setIdeaData({
        startupName: "",
        ideaSummary: "",
        category: "",
        pitchTone: "",
      })
      navigate(`/GeneratePitch/${ideaRef.id}`)
    } catch (error) {
      console.error("Error saving idea:", error);
      alert("Something went wrong while saving");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 p-4">
      
      <div className="absolute top-6 left-6">
        <button
          type="button"
          onClick={() => navigated("/dashboard")} 
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold border border-gray-300"
        >
          ← Back to Dashboard
        </button>
      </div>

      
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2 text-indigo-700">
          PitchCraft Studio
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Turn your startup dream into a real idea. Submit your pitch below.
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-8 sm:p-10 border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
          Add Your Startup Idea
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-gray-700 font-semibold">
              Startup Name
            </label>
            <input
              type="text"
              name="startupName"
              value={ideaData.startupName}
              onChange={handleChange}
              placeholder="Enter Startup Name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-semibold">
              Idea Summary
            </label>
            <textarea
              name="ideaSummary"
              value={ideaData.ideaSummary}
              onChange={handleChange}
              placeholder="Describe your idea briefly"
              rows="4"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-semibold">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={ideaData.category}
              onChange={handleChange}
              placeholder="e.g. Education, HealthTech, AI Tools"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 font-semibold">
              Pitch Tone
            </label>
            <select
              name="pitchTone"
              value={ideaData.pitchTone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
            >
              <option value="">Select Pitch Tone</option>
              <option value="formal">Formal & Professional</option>
              <option value="fun">Creative & Fun</option>
              <option value="bold">Bold & Confident</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className={`w-full py-3 mt-4 rounded-lg font-bold text-lg text-white ${
              saving ? "bg-gray-400" : "bg-indigo-600"
            }`}
          >
            {saving ? "Saving..." : "Save My Idea"}
          </button>
        </form>
      </div>
      <footer className="mt-10 text-sm text-gray-500 text-center">
        © 2025 PitchCraft. All rights reserved.
      </footer>
    </div>
  );
};

export default Createpitch;
