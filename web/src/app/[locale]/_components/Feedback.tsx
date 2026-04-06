// src/components/WebsiteFeedback.tsx
"use client";

import React, { useState } from "react";
import { Smile, Frown, Meh } from "lucide-react";

const ratings = [
  { id: 1, label: "Poor", color: "text-red-600", emoji: "😞" },
  { id: 2, label: "Fair", color: "text-orange-500", emoji: "😕" },
  { id: 3, label: "Neutral", color: "text-yellow-500", emoji: "😐" },
  { id: 4, label: "Good", color: "text-lime-600", emoji: "🙂" },
  { id: 5, label: "Excellent", color: "text-green-600", emoji: "😀" },
];

const WebsiteFeedback = () => {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [remarks, setRemarks] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Rating: ${selectedRating}, Remarks: ${remarks}`);
  };

  return (
    <div className="bg-gradient-to-r from-[#f6f0f0] to-[#fceeee] w-full items-center justify-center">
      <div className="bg-gradient-to-r from-gray-700 via-red-900 to-red-100 shadow-md w-full flex flex-col md:flex-row gap-8 p-10">
        {/* Left Section */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            How would you rate your experience with this website?
          </h2>
          <p className="text-gray-600 mb-6">
            Your feedback helps us maintain and improve our service quality.
          </p>

          <div className="flex justify-between max-w-md">
            {ratings.map((rating) => (
              <div
                key={rating.id}
                className={`flex flex-col items-center cursor-pointer transition-transform ${
                  selectedRating === rating.id ? "scale-110" : ""
                }`}
                onClick={() => setSelectedRating(rating.id)}
              >
                <span
                  className={`text-5xl ${rating.color} ${
                    selectedRating === rating.id
                      ? "drop-shadow-md"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {rating.emoji}
                </span>
                <p className="text-sm text-gray-700 mt-2">{rating.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="md:w-1/2">
          <h3 className="font-semibold text-gray-900 mb-2">Feedback</h3>
          <p className="text-gray-600 mb-4">
            Is there any way we could do better?
          </p>
          <form onSubmit={handleSubmit}>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Additional remarks (optional)"
            />

            <div className="flex justify-end gap-4 mt-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedRating(null);
                  setRemarks("");
                }}
                className="px-5 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WebsiteFeedback;
