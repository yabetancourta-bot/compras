import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsArray = [
    {
      category: 'Plantas Purificadoras de Aire',
      plants: [
        {
          name: 'Lengua de Suegra',
          image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description: 'Produce oxígeno durante la noche y mejora la calidad del aire.',
          cost: '$15',
        },
        {
          name: 'Planta Araña',
          image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
          description: 'Filtra toxinas del ambiente y es muy fácil de cuidar.',
          cost: '$12',
        },
        {
          name: 'Cuna de Moisés',
          image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
          description: 'Elimina esporas de moho y purifica el aire interior.',
          cost: '$18',
        },
        {
          name: 'Helecho de Boston',
          image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
          description: 'Aporta humedad natural y purifica espacios cerrados.',
          cost: '$20',
        },
        {
          name: 'Árbol del Caucho',
          image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
          description: 'Hojas brillantes y resistentes que absorben contaminantes.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
          description: 'Gel calmante para la piel y excelente purificador natural.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Plantas Aromáticas',
      plants: [
        {
          name: 'Lavanda',
          image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
          description: 'Aroma relajante que favorece el descanso y reduce el estrés.',
          cost: '$20',
        },
        {
          name: 'Jazmín',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop',
          description: 'Fragancia dulce e intensa con flores blancas delicadas.',
          cost: '$18',
        },
        {
          name: 'Romero',
          image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
          description: 'Aroma revitalizante ideal para la cocina y el hogar.',
          cost: '$15',
        },
        {
          name: 'Menta',
          image: 'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
          description: 'Hojas frescas perfectas para infusiones y gastronomía.',
          cost: '$12',
        },
        {
          name: 'Toronjil',
          image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
          description: 'Aroma cítrico suave que ayuda a aliviar la tensión.',
          cost: '$14',
        },
        {
          name: 'Jacinto',
          image: 'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
          description: 'Planta floral con aroma intenso y colores vibrantes.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Plantas de Bajo Mantenimiento',
      plants: [
        {
          name: 'Planta ZZ',
          image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop',
          description: 'Prospera con poca luz y requiere riegos muy espaciados.',
          cost: '$25',
        },
        {
          name: 'Potos',
          image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
          description: 'Enredadera resistente que se adapta a casi cualquier ambiente.',
          cost: '$10',
        },
        {
          name: 'Planta de Hierro',
          image: 'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
          description: 'Extremadamente resistente a la poca luz y al descuido.',
          cost: '$20',
        },
        {
          name: 'Suculentas Mixtas',
          image: 'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
          description: 'Toleran la sequía y ofrecen formas y colores únicos.',
          cost: '$18',
        },
        {
          name: 'Aglaonema',
          image: 'https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg',
          description: 'Follaje decorativo de cuidados mínimos para interiores.',
          cost: '$22',
        },
        {
          name: 'Orégano',
          image: 'https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg',
          description: 'Planta resistente, aromática y útil para cocinar.',
          cost: '$10',
        },
      ],
    },
  ];

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeNavClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand" onClick={handleHomeNavClick}>
          <img
            src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
            alt="Paradise Nursery Logo"
            className="navbar-logo"
          />
          <div>
            <h3>Paradise Nursery</h3>
            <span>Donde lo verde se une con la serenidad</span>
          </div>
        </div>

        <div className="navbar-links">
          <a href="#inicio" onClick={handleHomeNavClick}>
            Inicio
          </a>
          <a href="#plantas" onClick={handlePlantsClick}>
            Plantas
          </a>
          <a href="#carrito" onClick={handleCartClick} className="cart-link">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              height="36"
              width="36"
              aria-label="Carrito"
            >
              <circle cx="80" cy="216" r="12" fill="white" />
              <circle cx="184" cy="216" r="12" fill="white" />
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="14"
              />
            </svg>
            <span className="cart-quantity-badge">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <section key={index} className="category-section">
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-list">
                {categoryObj.plants.map((plant, plantIndex) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex}>
                      <h3 className="product-title">{plant.name}</h3>
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <p className="product-cost">{plant.cost}</p>
                      <p className="product-description">{plant.description}</p>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
