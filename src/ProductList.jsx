import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const img = (file) => `${import.meta.env.BASE_URL}images/${file}.svg`;

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: img('snake-plant'), cost: 15 },
      { name: 'Spider Plant', image: img('spider-plant'), cost: 12 },
      { name: 'Peace Lily', image: img('peace-lily'), cost: 18 },
      { name: 'Boston Fern', image: img('boston-fern'), cost: 20 },
      { name: 'Rubber Plant', image: img('rubber-plant'), cost: 22 },
      { name: 'Pothos', image: img('pothos'), cost: 10 },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', image: img('lavender'), cost: 20 },
      { name: 'Jasmine', image: img('jasmine'), cost: 18 },
      { name: 'Rosemary', image: img('rosemary'), cost: 15 },
      { name: 'Mint', image: img('mint'), cost: 12 },
      { name: 'Lemon Balm', image: img('lemon-balm'), cost: 14 },
      { name: 'Basil', image: img('basil'), cost: 10 },
    ],
  },
  {
    category: 'Easy Care Succulents',
    plants: [
      { name: 'Aloe Vera', image: img('aloe-vera'), cost: 14 },
      { name: 'ZZ Plant', image: img('zz-plant'), cost: 25 },
      { name: 'Cast Iron Plant', image: img('cast-iron-plant'), cost: 24 },
      { name: 'Jade Plant', image: img('jade-plant'), cost: 16 },
      { name: 'Haworthia', image: img('haworthia'), cost: 13 },
      { name: 'Echeveria', image: img('echeveria'), cost: 15 },
    ],
  },
];

export function Navbar({ onNavigate }) {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <nav className="navbar">
      <span className="navbar-brand">Paradise Nursery</span>
      <div className="navbar-links">
        <button onClick={() => onNavigate('home')}>Home</button>
        <button onClick={() => onNavigate('plants')}>Plants</button>
        <button className="cart-link" onClick={() => onNavigate('cart')} aria-label={`Cart, ${totalItems} items`}>
          <svg viewBox="0 0 256 256" width="34" height="34" aria-hidden="true">
            <rect width="156" height="156" fill="none" />
            <circle cx="80" cy="216" r="12" />
            <circle cx="184" cy="216" r="12" />
            <path
              d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
              fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"
            />
          </svg>
          <span className="cart-count">{totalItems}</span>
        </button>
      </div>
    </nav>
  );
}

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <main className="product-grid-container">
        {plantsArray.map((group) => (
          <section key={group.category} className="category">
            <h2 className="category-title">{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <article className="product-card" key={plant.name}>
                  <img className="product-image" src={plant.image} alt={plant.name} />
                  <h3 className="product-title">{plant.name}</h3>
                  <p className="product-price">${plant.cost}</p>
                  <button
                    className="product-button"
                    disabled={isInCart(plant.name)}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
