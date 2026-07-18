import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h4 className="price">${product.price}</h4>
        <p className="title">{product.name}</p>
        <p className="category">{product.category}</p>
      </div>
    </div>
  );
};

export default ProductCard;