import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// --- 1. PRODUCT DATA (5 Items Per Category in PKR) ---
const categories = {
  Electronics: [
    { id: 1, name: "Wireless Headphones", price: 33500, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { id: 2, name: "Shopy Smart Watch", price: 55000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
    { id: 3, name: "Bluetooth Speaker", price: 21000, image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400" },
    { id: 4, name: "Mechanical Keyboard", price: 30500, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400" },
    { id: 5, name: "Gaming Mouse", price: 15000, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400" },
  ],
  Fashion: [
    { id: 6, name: "Running Sneakers", price: 23500, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 7, name: "Classic Denim", price: 18000, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400" },
    { id: 8, name: "Leather Jacket", price: 69000, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
    { id: 9, name: "Cotton Hoodie", price: 12500, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400" },
    { id: 10, name: "Wrist Watch", price: 36000, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400" },
  ],
  HomeDecor: [
    { id: 11, name: "Modern Desk Lamp", price: 11000, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400" },
    { id: 12, name: "Ceramic Vase", price: 6900, image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=400" },
    { id: 13, name: "Wall Clock", price: 9500, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400" },
    { id: 14, name: "Scented Candle", price: 4200, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400" },
    { id: 15, name: "Indoor Plant", price: 5500, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400" },
  ]
};

export default function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(item => item.id !== id));

  const updateQty = (id, amount) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item
    ));
  };

  // --- FIXED: CHECKOUT HANDLER ---
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your bag is empty!");
      return;
    }
    const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    alert(`Order Placed Successfully!\nTotal Amount: PKR ${total.toLocaleString()}\nPayment Method: Cash on Delivery`);
    setCartItems([]); // Clear the cart after checkout
  };

  return (
    <Router>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 5%', background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <Link to="/" style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#6c5ce7', textDecoration: 'none' }}>SHOPY</Link>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={{ margin: '0 15px', textDecoration: 'none', color: '#2d3436', fontWeight: '600' }}>Home</Link>
          <Link to="/cart" style={{ margin: '0 15px', textDecoration: 'none', color: '#2d3436', fontWeight: '600' }}>
            Cart ({cartItems.reduce((a, b) => a + b.qty, 0)}) 🛒
          </Link>
          <Link to="/login" style={{ margin: '0 15px', textDecoration: 'none', color: '#2d3436', fontWeight: '600' }}>Login</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        {/* FIXED: Single Route for cart passing the checkout handler */}
        <Route path="/cart" element={<Cart items={cartItems} updateQty={updateQty} removeFromCart={removeFromCart} onCheckout={handleCheckout} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

// --- 2. HOME PAGE (PKR Formatting) ---
const Home = ({ addToCart }) => (
  <div style={{ padding: '30px 5%', background: '#f9f9fb' }}>
    <div style={{ background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)', padding: '60px', borderRadius: '25px', marginBottom: '40px', color: 'white', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Shopy Pakistan</h1>
      <p style={{ fontSize: '1.3rem' }}>Great deals on premium local and international items.</p>
    </div>

    {Object.keys(categories).map(catName => (
      <div key={catName} style={{ marginBottom: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ color: '#2d3436', borderLeft: '6px solid #6c5ce7', paddingLeft: '15px', fontSize: '1.8rem' }}>{catName}</h2>
          <span style={{ color: '#6c5ce7', cursor: 'pointer', fontWeight: 'bold' }}>View All →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '15px' }}>
          {categories[catName].map(p => (
            <div key={p.id} style={{ background: '#fff', padding: '12px', borderRadius: '15px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
              <img src={p.image} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px' }} alt={p.name} />
              <h5 style={{ margin: '12px 0 5px', color: '#2d3436', fontSize: '0.95rem' }}>{p.name}</h5>
              <p style={{ color: '#6c5ce7', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '12px' }}>
                PKR {p.price.toLocaleString()}
              </p>
              <button onClick={() => addToCart(p)} style={{ background: '#6c5ce7', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', width: '100%', fontWeight: '600' }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// --- 3. CART PAGE (PKR Calculation) ---
const Cart = ({ items, updateQty, removeFromCart, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
  return (
    <div style={{ padding: '40px 5%', background: '#f9f9fb', minHeight: '90vh' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div style={{ background: '#fff', padding: '25px', borderRadius: '20px' }}>
          <h3 style={{ marginBottom: '25px' }}>My Cart</h3>
          {items.length === 0 ? <p>Bag is empty.</p> : items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #f1f1f1' }}>
              <img src={item.image} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '10px' }} />
              <div style={{ flex: 1, marginLeft: '20px' }}>
                <p style={{ fontWeight: 'bold' }}>{item.name}</p>
                <button onClick={() => removeFromCart(item.id)} style={{ color: '#ff7675', border: 'none', background: 'none', cursor: 'pointer' }}>Remove</button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <button onClick={() => updateQty(item.id, -1)}>-</button>
                <span style={{ margin: '0 12px' }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <p style={{ marginLeft: '30px', color: '#6c5ce7', fontWeight: 'bold' }}>
                PKR {(item.price * item.qty).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
        <div style={{ background: '#fff', padding: '25px', borderRadius: '20px', height: 'fit-content' }}>
          <h4>Order Summary</h4>
          <p style={{ fontSize: '0.9rem', color: '#636e72', marginTop: '15px' }}>📍 Home Address: Islamabad, Pakistan</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontWeight: 'bold', fontSize: '1.4rem' }}>
            <span>Total:</span>
            <span style={{ color: '#6c5ce7' }}>PKR {subtotal.toLocaleString()}</span>
          </div>
          {/* FIXED: Connected the button to the onCheckout prop */}
          <button onClick={onCheckout} style={{ width: '100%', background: '#6c5ce7', color: '#fff', padding: '15px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>CHECKOUT</button>
        </div>
      </div>
    </div>
  );
};

// --- 4. SIGNUP & LOGIN ---
const Signup = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0', background: '#f9f9fb', minHeight: '90vh' }}>
      <div style={{ background: '#fff', padding: '40px', width: '420px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
        <h2 style={{ textAlign: 'center', color: '#6c5ce7', marginBottom: '30px' }}>Sign Up</h2>
        <input type="text" placeholder="Full Name" style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', border: '1px solid #dfe6e9' }} />
        <input type="email" placeholder="Email" style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', border: '1px solid #dfe6e9' }} />
        <textarea placeholder="Delivery Address" style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #dfe6e9', height: '80px' }} />
        <button onClick={() => { alert('Success!'); navigate('/login'); }} style={{ width: '100%', background: '#6c5ce7', color: '#fff', padding: '14px', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>REGISTER</button>
      </div>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0', background: '#f9f9fb', minHeight: '90vh' }}>
      <div style={{ background: '#fff', padding: '40px', width: '400px', borderRadius: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#6c5ce7', marginBottom: '30px' }}>Sign In</h2>
        <input type="text" placeholder="Email" style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', border: '1px solid #dfe6e9' }} />
        <input type="password" placeholder="Password" style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #dfe6e9' }} />
        <button style={{ width: '100%', background: '#6c5ce7', color: '#fff', padding: '14px', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>LOGIN</button>
        <p style={{ marginTop: '20px' }}>New here? <span onClick={() => navigate('/signup')} style={{ color: '#6c5ce7', cursor: 'pointer', fontWeight: 'bold' }}>Sign up</span></p>
      </div>
    </div>
  );
};