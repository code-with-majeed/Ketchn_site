// components/Dashboard/ChefDashboard/ChefReviews.jsx
import React from 'react';
import { FiStar } from 'react-icons/fi';

const ChefReviews = () => {
  const reviews = [
    { id: 1, customer: 'Emily', rating: 5, comment: 'Amazing food!', date: '2025-03-12' },
    { id: 2, customer: 'Frank', rating: 4, comment: 'Very tasty, would order again.', date: '2025-03-10' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Reviews & Ratings</h1>
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="bg-gray-800 rounded-xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white font-semibold">{review.customer}</p>
                <div className="flex items-center my-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-500'} />
                  ))}
                </div>
                <p className="text-gray-300">{review.comment}</p>
              </div>
              <p className="text-gray-400 text-sm">{review.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChefReviews;