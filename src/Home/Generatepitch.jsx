import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export default function Generatepitch() {
  const { pitchId } = useParams();
  const [pitch, setPitch] = useState(null);
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (pitchData = pitch) => {
    if (!pitchData) return;
    setLoading(true);

    try {
      const model = await genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const prompt = `
      Generate a ${pitchData.pitchTone || "short"} startup pitch.
      Idea: ${pitchData.startupName}
      Description: ${pitchData.ideaSummary}
      Industry: ${pitchData.category}
      Make it catchy, professional, and clear.
      `;

      const result = await model.generateContent(prompt);

      let text = "";
      if (result.response && result.response.text) {
        text = await result.response.text();
      } else if (result.output_text) {
        text = result.output_text;
      } else {
        text = "AI returned no text.";
      }

      setGenerated(text);

      await updateDoc(doc(db, "pitchData", pitchId), {
        generatedPitch: text,
        generatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("AI Error:", err);
      alert("❌ Error generating pitch");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function fetchPitch() {
      const ideaRef = doc(db, "pitchData", pitchId);
      const snap = await getDoc(ideaRef);
      if (snap.exists()) {
        const pitchData = { id: snap.id, ...snap.data() };
        setPitch(pitchData);

        if (snap.data().generatedPitch) {
          setGenerated(snap.data().generatedPitch);
        } else {
          try {
            await handleGenerate(pitchData);
          } catch (err) {
            console.error("AI generation failed:", err);
          }
        }
      } else {
        console.error("Pitch not found");
      }
    }

    fetchPitch();
  }, [pitchId]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10 px-4">
      {pitch ? (
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-md p-6">
          <h2 className="text-3xl font-bold text-indigo-700 mb-4">{pitch.startupName}</h2>

          <div className="mb-4 space-y-2">
            <p><span className="font-semibold text-gray-700">Description:</span> {pitch.ideaSummary}</p>
            <p><span className="font-semibold text-gray-700">Industry:</span> {pitch.category}</p>
            <p><span className="font-semibold text-gray-700">Pitch Tone:</span> {pitch.pitchTone}</p>
          </div>

          {!generated && (
            <button
              onClick={() => handleGenerate()}
              disabled={loading}
              className={`w-full py-2 mt-4 font-medium rounded-lg text-white ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {loading ? "Generating..." : "Generate Pitch with AI"}
            </button>
          )}

          {generated && (
            <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">Generated Pitch</h3>
              <p className="text-gray-800 whitespace-pre-wrap">{generated}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="text-gray-600 text-center">Loading pitch...</p>
      )}
    </div>
  );
}
