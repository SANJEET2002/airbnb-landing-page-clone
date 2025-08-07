import React from 'react';
import { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Fallback to a placeholder image if the original fails to load
    e.currentTarget.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop&crop=center';
  };

  return (
    <div className="flex-shrink-0 w-44 sm:w-48 cursor-pointer group property-card">
      <div className="relative">
        <img
          src={category.image}
          alt={category.title}
          onError={handleImageError}
          className="w-full h-44 sm:h-48 object-cover rounded-2xl property-image"
        />
        <button className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="mt-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 truncate text-sm leading-tight">{category.title}</h3>
            {/* <p className="text-gray-500 text-xs mt-0.5 leading-tight">{category.location}</p> */}
          </div>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <p className="text-gray-900 font-bold text-sm leading-tight">
            ₹{Math.floor(Math.random() * 5000) + 2000} <span className="text-gray-500 font-normal">for 2 nights</span>
          </p>
          <div className="flex items-center">
            <span className="text-yellow-500 text-xs">★</span>
            <span className="text-yellow-500 text-xs ml-1">{(Math.random() * 0.5 + 4.5).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard; 