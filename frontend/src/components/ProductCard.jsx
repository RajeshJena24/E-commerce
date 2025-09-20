import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product._id}`, { state: { product } }); // assuming MongoDB _id
  };

  return (
    <div 
      className="bg-white p-4 shadow rounded-md w-full max-w-xs cursor-pointer"
      onClick={handleClick}
    >
      <img src={product.productImage} alt={product.productName} className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-bold mt-2">{product.productName}</h3>
      <p className="text-gray-600">₹{product.productPrice}</p>
      <p className="text-sm text-gray-500 mt-1">{product.productDescription}</p>
      <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
