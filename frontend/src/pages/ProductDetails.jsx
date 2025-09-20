// pages/ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!product) {
        try {
          const res = await axios.get(`http://localhost:5000/product/${id}`);
          setProduct(res.data);
          setLoading(false);
        } catch (err) {
          console.error("Error fetching product:", err);
          setLoading(false);
        }
      }
    };
    fetchProduct();
  }, [id, product]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold text-red-500">Product data not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left: Product Image */}
        <div className="md:w-1/2 w-full">
          <img
            src={product.productImage}
            alt={product.productName}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Right: Product Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-bold mb-4">{product.productName}</h2>
            <p className="text-2xl text-gray-700 font-semibold mb-2">₹{product.productPrice}</p>
            <p className="text-gray-600 mb-4">{product.productDescription}</p>

            {product.seller?.name && (
              <p className="text-sm text-gray-500 italic">
                Sold by <span className="font-medium text-gray-700">{product.seller}</span>
              </p>
            )}
          </div>

          <div className="flex gap-4 mt-6">
            <button className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition">
              Add to Cart
            </button>
            <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
