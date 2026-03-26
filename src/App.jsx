import React, { useEffect, useReducer, useState } from 'react';
import './index.css';
import { fetchProducts, fetchCompatibilityRules } from './data/api';
import { configuratorReducer, initialState } from './store/configuratorReducer';
import PreviewArea from './components/PreviewArea';
import Configurator from './components/Configurator';
import { buildV3Payload, addToCartMock } from './services/CartService';

function App() {
  const [data, setData] = useState({ size: [], body: [], face: [], crown: [] });
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [state, dispatch] = useReducer(configuratorReducer, initialState);

  useEffect(() => {
    // Mimic fetching the products and rules for the default size on load
    const init = async () => {
      try {
        const [products, compRules] = await Promise.all([
          fetchProducts(initialState.size),
          fetchCompatibilityRules(initialState.size)
        ]);
        setData(products);
        setRules(compRules);
      } catch (e) {
        console.error("Failed to load data", e);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Compute Total Price
  const totalPrice = [state.body, state.face, state.crown]
    .filter(Boolean)
    .reduce((sum, item) => sum + item.price, 0);

  const handleAddToCart = async () => {
    const payload = buildV3Payload("21", [state.body, state.face, state.crown]);
    const response = await addToCartMock(payload);
    alert(response.message);
  };

  if (loading) {
    return (
      <div className="app-layout" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <h2>Loading Varalakshmi Engine...</h2>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <PreviewArea state={state} data={data} />
      
      <div style={{ display: 'flex', flexDirection: 'column', flex: '4', maxWidth: '500px' }}>
        <Configurator 
          state={state} 
          dispatch={dispatch} 
          data={data} 
          rules={rules} 
        />
        
        <div className="cart-footer">
          <div className="price-row">
            <span>Total Price</span>
            <span>₹{totalPrice}</span>
          </div>
          <button 
            className="add-to-cart-btn" 
            onClick={handleAddToCart}
            disabled={!state.body}
          >
            Generate Cart Payload
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
