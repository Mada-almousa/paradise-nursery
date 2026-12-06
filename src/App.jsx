import React, { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  // 'home' | 'plants' | 'cart'
  const [view, setView] = useState('home');

  if (view === 'plants') return <ProductList onNavigate={setView} />;
  if (view === 'cart')
    return <CartItem onNavigate={setView} onContinueShopping={() => setView('plants')} />;

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="tagline">Where green things come home</p>
        <button className="get-started-button" onClick={() => setView('plants')}>
          Get Started
        </button>
      </div>
      <div className="aboutus-container">
        <AboutUs />
      </div>
    </div>
  );
}

export default App;
