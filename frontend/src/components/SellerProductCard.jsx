import React from "react";

const SellerProductCard = ({ product, onDelete, onEdit }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4 w-full max-w-md">
      <img
        src={product.productImage}
        alt={product.productName}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h2 className="text-xl font-semibold text-gray-800 mb-1">{product.productName}</h2>
      <p className="text-gray-600 mb-1">Price: ₹{product.productPrice}</p>
      <p className="text-gray-700 mb-3">{product.productDescription}</p>
      <div className="flex justify-between">
        <button
          onClick={() => onEdit(product)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Edit Product
        </button>
        <button
          onClick={() => onDelete(product._id)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete Product
        </button>
      </div>
    </div>
  );
};

export default SellerProductCard;
