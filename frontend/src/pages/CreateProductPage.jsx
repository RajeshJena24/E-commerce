import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CreateProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productName: '',
    productPrice: '',
    productDescription: '',
    productImage: ''
  });

  // Get user and token from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  // Redirect if not a seller
  useEffect(() => {
    if (!user) {
      toast.error("Please log in first.");
      navigate('/login');
    } else if (user.role !== 'seller') {
      toast.error("Only sellers can access this page.");
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/product/create",
        formData,
        {
          // headers: {
          //   Authorization: `Bearer ${token}`
          // },
          withCredentials: true
        }
      );

      toast.success("Product created successfully!");
      setFormData({
        productName: '',
        productPrice: '',
        productDescription: '',
        productImage: ''
      });
      navigate("/seller-products");
    } catch (error) {
      console.error("Error creating product:", error.message);
      toast.error(
        error.response?.data?.message || "Something went wrong while creating the product."
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-md w-[400px] space-y-4">
        <h2 className="text-xl font-bold mb-2 text-center">Create Product</h2>

        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />

        <input
          type="number"
          name="productPrice"
          placeholder="Product Price"
          value={formData.productPrice}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />

        <input
          type="text"
          name="productImage"
          placeholder="Image URL"
          value={formData.productImage}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />

        <textarea
          name="productDescription"
          placeholder="Product Description"
          value={formData.productDescription}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreateProductPage;
