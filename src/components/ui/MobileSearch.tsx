import React from 'react';

const MobileSearch: React.FC = () => {
  return (
    <div className="md:hidden px-4 py-3 bg-white border-b border-gray-200">
      <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm">
        <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-sm text-gray-500">Where to?</span>
      </div>
    </div>
  );
};

export default MobileSearch; 