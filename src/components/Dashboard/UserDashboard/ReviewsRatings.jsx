// src/components/Dashboard/UserDashboard/ReviewsRatings.jsx
import React, { useState } from 'react';
import { FiStar } from 'react-icons/fi';

const ReviewsRatings = () => {
  const [reviews, setReviews] = useState([
    { id: 1, chef: 'Chef John', rating: 5, comment: 'Amazing food!', date: '2025-03-01' },
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Reviews</h1>
      {reviews.map((r) => (
        <div key={r.id} className="bg-gray-800 p-4 rounded-lg mb-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">{r.chef}</h3>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} fill={i < r.rating ? 'currentColor' : 'none'} />
              ))}
            </div>
          </div>
          <p className="text-gray-300 mt-2">{r.comment}</p>
          <p className="text-gray-500 text-sm mt-1">{r.date}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewsRatings;