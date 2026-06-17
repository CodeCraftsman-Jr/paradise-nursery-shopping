import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Compute total item count in cart
  const totalItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: 'Air Purifying',
      plants: [
        { id: 1, name: 'Snake Plant', cost: 15, image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=300&auto=format&fit=crop', description: 'Produces oxygen at night.' },
        { id: 2, name: 'Spider Plant', cost: 12, image: 'https://images.unsplash.com/photo-1512428813824-f4d0c1c4f855?q=80&w=300&auto=format&fit=crop', description: 'Cleans carbon monoxide from the air.' },
        { id: 3, name: 'Peace Lily', cost: 18, image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?q=80&w=300&auto=format&fit=crop', description: 'Filters benzene and formaldehyde.' },
        { id: 4, name: 'Boston Fern', cost: 20, image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0ec6?q=80&w=300&auto=format&fit=crop', description: 'Thrives in high humidity.' },
        { id: 5, name: 'Aloe Vera', cost: 14, image: 'https://images.unsplash.com/photo-1596547610012-70b6a22ef7e0?q=80&w=300&auto=format&fit=crop', description: 'Medicinal properties and air filter.' },
        { id: 6, name: 'English Ivy', cost: 16, image: 'https://images.unsplash.com/photo-1530079037463-807b55ae249d?q=80&w=300&auto=format&fit=crop', description: 'Reduces airborne mold particles.' }
      ]
    },
    {
      category: 'Aromatic',
      plants: [
        { id: 7, name: 'Lavender', cost: 22, image: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=300&auto=format&fit=crop', description: 'Calming fragrance.' },
        { id: 8, name: 'Rosemary', cost: 15, image: 'https://images.unsplash.com/photo-1515002246390-7bf7e8f87b54?q=80&w=300&auto=format&fit=crop', description: 'Great for cooking and aroma.' },
        { id: 9, name: 'Mint', cost: 10, image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=300&auto=format&fit=crop', description: 'Crisp refreshing scent.' },
        { id: 10, name: 'Eucalyptus', cost: 25, image: 'https://images.unsplash.com/photo-1514867160756-32d847116812?q=80&w=300&auto=format&fit=crop', description: 'Clear breathing fragrance.' },
        { id: 11, name: 'Sweet Basil', cost: 12, image: 'https://images.unsplash.com/photo-1596375361004-9844f2b1d3ef?q=80&w=300&auto=format&fit=crop', description: 'Wonderful culinary and aromatic herb.' },
        { id: 12, name: 'Jasmine', cost: 28, image: 'https://images.unsplash.com/photo-1601662528567-526cd06f6582?q=80&w=300&auto=format&fit=crop', description: 'Exotic sweet-smelling flowers.' }
      ]
    },
    {
      category: 'Easy Care',
      plants: [
        { id: 13, name: 'Cast Iron Plant', cost: 30, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=300&auto=format&fit=crop', description: 'Indestructible houseplant.' },
        { id: 14, name: 'ZZ Plant', cost: 24, image: 'https://images.unsplash.com/photo-1632203171982-cc0df6e9ceb4?q=80&w=300&auto=format&fit=crop', description: 'Thrives on neglect.' },
        { id: 15, name: 'Pothos', cost: 15, image: 'https://images.unsplash.com/photo-1596375361004-9844f2b1d3ef?q=80&w=300&auto=format&fit=crop', description: 'Fast-growing vining plant.' },
        { id: 16, name: 'Jade Plant', cost: 18, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=300&auto=format&fit=crop', description: 'Symbol of good luck.' },
        { id: 17, name: 'Chinese Evergreen', cost: 20, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=300&auto=format&fit=crop', description: 'Tolerates low light well.' },
        { id: 18, name: 'Ponytail Palm', cost: 26, image: 'https://images.unsplash.com/photo-1512428813824-f4d0c1c4f855?q=80&w=300&auto=format&fit=crop', description: 'Stores water in its bulbous trunk.' }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAddedToCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <div className="navbar-logo" onClick={() => setShowCart(false)}>
          <h3>Paradise Nursery</h3>
        </div>
        <div className="navbar-links">
          <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Plants</a>
          <div className="cart-icon-container" onClick={() => setShowCart(true)}>
            <span className="cart-icon">🛒</span>
            {totalItemsCount > 0 && <span className="cart-badge">{totalItemsCount}</span>}
          </div>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="products-container">
          {plantsArray.map((catGroup, idx) => (
            <div key={idx} className="category-section">
              <h2 className="category-title">{catGroup.category} Plants</h2>
              <div className="plants-grid">
                {catGroup.plants.map(plant => (
                  <div key={plant.id} className="plant-card">
                    <img src={plant.image} alt={plant.name} className="plant-image" />
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-desc">{plant.description}</p>
                    <p className="plant-price">${plant.cost}</p>
                    <button
                      className="add-to-cart-btn"
                      disabled={isAddedToCart(plant.id)}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {isAddedToCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
