import React, { useState } from 'react';
import './App.css'; // Assuming you have a CSS file for tailwind

const API_URL = import.meta.env.VITE_API_URL;

console.log(API_URL); // should print http://localhost:3000

function MovieRecommendationApp() {
  const [movieName, setMovieName] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setRecommendations([]);

    try {
      const response = await fetch(`${API_URL}/recommend`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ movie: movieName }),
});
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
      }

      setRecommendations(data.recommendations);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-8">Movie Recommendation System</h1>

        <form onSubmit={handleSubmit} className="flex justify-center gap-4 mb-8">
          <input
            type="text"
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
            placeholder="Enter a movie name..."
            required
            className="w-2/3 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-blue-700 transition"
          >
            Recommend
          </button>
        </form>

        {message && (
          <p className="text-red-600 text-center mb-4">{message}</p>
        )}

        {recommendations.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-center mb-6">Top 5 Similar Movies:</h2>
            <div className="flex gap-6 overflow-x-auto pb-2 justify-center">
              {recommendations.map((rec) => (
                <div key={rec.title} className="flex-shrink-0 w-32 text-center bg-gray-50 p-2 rounded-lg shadow">
                  <img
                    src={rec.poster}
                    alt={`Poster of ${rec.title}`}
                    className="w-full h-44 object-cover rounded"
                  />
                  <p className="mt-2 text-sm font-medium text-gray-800">{rec.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieRecommendationApp;