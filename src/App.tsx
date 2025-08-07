import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PropertySection from './components/sections/PropertySection';
import CategorySection from './components/sections/CategorySection';
import { popularProperties, puneProperties } from './data/properties';
import { categories } from './data/categories';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-4">
        {/* Categories Section */}
        <CategorySection 
          title="Available next month in Pune" 
          categories={categories} 
        />
        
        {/* Popular Properties Section */}
        <PropertySection 
          title="Popular homes in Bengaluru" 
          properties={popularProperties} 
        />
        
        {/* Orlando Properties Section */}
        <PropertySection 
          title="Available next month in Pune" 
          properties={puneProperties} 
        />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
