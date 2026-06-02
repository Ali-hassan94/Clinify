// Feedback.jsx
import React, { useState } from "react";
import { FaCommentDots, FaStar, FaRobot } from "react-icons/fa";

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [newFeedback, setNewFeedback] = useState({
    patient: "",
    doctor: "",
    rating: 0,
    comment: "",
  });

  const handleAddFeedback = () => {
    const { patient, doctor, rating, comment } = newFeedback;
    if (!patient || !doctor || !rating || !comment) {
      alert("Please fill all fields!");
      return;
    }
    setFeedbacks((prev) => [
      ...prev,
      { id: Date.now(), ...newFeedback },
    ]);
    setNewFeedback({ patient: "", doctor: "", rating: 0, comment: "" });
  };

  const analyzeFeedback = () => {
    if (feedbacks.length === 0) return "No feedback yet!";
    const avgRating =
      feedbacks.reduce((acc, f) => acc + Number(f.rating), 0) / feedbacks.length;
    if (avgRating >= 4) return "Great job! Keep up the excellent service!";
    if (avgRating >= 2) return "Consider improving patient communication and punctuality.";
    return "Urgent improvement needed in patient care and interaction!";
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-blue-500 flex items-center">
          <FaCommentDots className="mr-2" /> Patient Feedback Dashboard
        </h1>
      </header>

      {/* Add Feedback */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaStar className="mr-2" /> Add New Feedback
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Patient Name"
            value={newFeedback.patient}
            onChange={(e) =>
              setNewFeedback({ ...newFeedback, patient: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Doctor Name"
            value={newFeedback.doctor}
            onChange={(e) =>
              setNewFeedback({ ...newFeedback, doctor: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <select
            value={newFeedback.rating}
            onChange={(e) =>
              setNewFeedback({ ...newFeedback, rating: Number(e.target.value) })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          >
            <option value={0}>Rate Doctor</option>
            <option value={1}>1 ⭐</option>
            <option value={2}>2 ⭐⭐</option>
            <option value={3}>3 ⭐⭐⭐</option>
            <option value={4}>4 ⭐⭐⭐⭐</option>
            <option value={5}>5 ⭐⭐⭐⭐⭐</option>
          </select>
          <input
            type="text"
            placeholder="Comment"
            value={newFeedback.comment}
            onChange={(e) =>
              setNewFeedback({ ...newFeedback, comment: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
        </div>
        <button
          onClick={handleAddFeedback}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
        >
          <FaCommentDots /> <span>Submit Feedback</span>
        </button>
      </div>

      {/* Feedback List */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">All Feedbacks</h2>
        {feedbacks.length === 0 ? (
          <p>No feedback submitted yet.</p>
        ) : (
          <ul className="space-y-3">
            {feedbacks.map((f) => (
              <li
                key={f.id}
                className="border-b pb-2 mb-2"
              >
                <p>
                  <span className="font-semibold text-blue-500">{f.patient}</span> rated{" "}
                  <span className="font-semibold">{f.doctor}</span> {f.rating} ⭐
                </p>
                <p className="text-gray-700 dark:text-gray-300">{f.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* AI Improvement Suggestions */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaRobot className="mr-2" /> AI Suggestions
        </h2>
        <p>{analyzeFeedback()}</p>
      </div>
    </div>
  );
}
