// pages/SellerProductPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SellerProductCard from '../components/SellerProductCard';
import { useNavigate } from 'react-router-dom';

const SellerProductPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchSellerProducts = async () => {
      if (!user || user.role !== 'seller') {
        navigate('/');
        return;
      }
      try {
        const res = await axios.get(`http://localhost:5000/product/seller/${user.id}`);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching seller products", err);
      }
    };
    fetchSellerProducts();
  }, [user, navigate]);

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/product/${productId}`, {
        withCredentials: true
      });
      setProducts(prev => prev.filter(product => product._id !== productId));
    } catch (error) {
      console.error("Error deleting product", error);
    }
  };

  const handleEdit = (product) => {
    // You can open a modal or redirect to an edit page with product info
    navigate(`/edit-product/${product._id}`, { state: { product } });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Products</h2>
        <button
          onClick={() => navigate('/create-product')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Create Product
        </button>
      </div>

      {products.length === 0 ? (
        <p>You have not added any products yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map(product => (
            <SellerProductCard
              key={product._id}
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerProductPage;
