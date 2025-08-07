import React from 'react';
import MobileSearch from '../ui/MobileSearch';



const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-0 sm:px-1 lg:px-2">
        {/* Top bar with logo and navigation */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center">
              {/* Airbnb Logo */}
              <svg className="w-8 h-8 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span className="text-xl font-semibold text-red-500 ml-2 airbnb-logo">airbnb</span>
            </div>
          </div>

          {/* Navigation Tabs - Centered with proper spacing */}
          <div className="hidden md:flex items-center space-x-12">
            <button className="flex flex-col items-center space-y-1 nav-tab text-gray-900 border-b-2 border-gray-900 pb-2">
              {/* Homes icon */}
              <img src="/home.png" alt="Homes" className="w-7 h-7" />
              <span className="text-xs font-semibold text-gray-900">Homes</span>
            </button>
            <button className="flex flex-col items-center space-y-1 nav-tab text-gray-900 relative">
              {/* Experiences icon */}
              <img src="/airBallon.png" alt="Experiences" className="w-7 h-7" />
              <span className="text-xs text-gray-500">Experiences</span>
            </button>
            <button className="flex flex-col items-center space-y-1 nav-tab text-gray-900 relative">
              {/* Services icon */}
              <img src="/bell.png" alt="Services" className="w-7 h-7" />
              <span className="text-xs text-gray-500">Services</span>
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-6">
            <button className="hidden md:block nav-tab text-gray-900 hover:text-gray-700">
              Become a host
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <MobileSearch />

        {/* Search Bar */}
        <div className="hidden md:flex items-center justify-center py-4">
          <div className="flex items-center bg-white border border-gray-300 rounded-full px-6 py-3 shadow-sm hover:shadow-md transition-shadow max-w-2xl w-full">
            <div className="flex items-center space-x-6 flex-1">
              <div className="flex flex-col">
                <span className="search-label text-gray-900">Where</span>
                <span className="search-placeholder text-gray-500">Search destinations</span>
              </div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="flex flex-col">
                <span className="search-label text-gray-900">Check in</span>
                <span className="search-placeholder text-gray-500">Add dates</span>
              </div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="flex flex-col">
                <span className="search-label text-gray-900">Check out</span>
                <span className="search-placeholder text-gray-500">Add dates</span>
              </div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="flex flex-col">
                <span className="search-label text-gray-900">Who</span>
                <span className="search-placeholder text-gray-500">Add guests</span>
              </div>
            </div>
            <button className="ml-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 