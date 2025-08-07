import React from 'react';
import PropertyCard from '../ui/PropertyCard';
import { Property } from '../../types';

interface PropertySectionProps {
  title: string;
  properties: Property[];
}

const PropertySection: React.FC<PropertySectionProps> = ({ title, properties }) => {
  return (
    <section className="py-8 property-section">
      <div className="max-w-7xl mx-auto px-0 sm:px-1 lg:px-2">
        <div className="flex items-center justify-between mb-8 px-2 sm:px-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h2>
          <div className="hidden lg:flex space-x-2">
            <button className="bg-white rounded-full p-1.5 shadow-lg hover:shadow-xl transition-shadow">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="bg-white rounded-full p-1.5 shadow-lg hover:shadow-xl transition-shadow">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div className="flex space-x-2 sm:space-x-3 overflow-x-auto pb-4 scrollbar-hide px-1 sm:px-0">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertySection; 