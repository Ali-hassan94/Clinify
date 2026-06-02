// Diagnosis.jsx
import React, { useState } from "react";
import { FaBrain, FaSearch, FaFileMedical } from "react-icons/fa";

export default function Diagnosis() {
  const [symptoms, setSymptoms] = useState("");
  const [results, setResults] = useState([]);

  const dummyAI = (input) => {
    // Fake AI logic for demo
    if (!input) return [];
    if (input.toLowerCase().includes("fever"))
      return [
        { condition: "Flu", tests: ["CBC", "Temperature check"] },
        { condition: "COVID-19", tests: ["PCR Test", "Oxygen Level"] },
      ];
    if (input.toLowerCase().includes("headache"))
      return [
        { condition: "Migraine", tests: ["Neurological Exam"] },
        { condition: "Tension Headache", tests: ["Blood Pressure Check"] },
      ];
    return [{ condition: "Unknown", tests: ["Further evaluation needed"] }];
  };

  const handleCheckSymptoms = () => {
    const aiResults = dummyAI(symptoms);
    setResults(aiResults);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-blue-500 flex items-center">
          <FaBrain className="mr-2" /> AI Diagnosis Suggestions
        </h1>
      </header>

      {/* Symptom Input */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaSearch className="mr-2" /> Enter Patient Symptoms
        </h2>
        <textarea
          rows={4}
          placeholder="Describe patient symptoms..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          className="w-full px-3 py-2 border rounded-md outline-none mb-4 resize-none"
        />
        <button
          onClick={handleCheckSymptoms}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
        >
          <FaFileMedical /> <span>Check Diagnosis</span>
        </button>
      </div>

      {/* AI Suggestions */}
      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Suggested Conditions</h2>
          <ul className="space-y-3">
            {results.map((res, idx) => (
              <li key={idx} className="border-b pb-2 mb-2">
                <p className="font-semibold text-blue-500">{res.condition}</p>
                <p className="text-gray-700 dark:text-gray-300">
                  Recommended Tests: {res.tests.join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
