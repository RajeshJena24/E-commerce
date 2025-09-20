// pages/EditProductPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, useLocation } from "react-router-dom";

const EditProductPage = () => {
  const { id } = useParams();
  const { state } = useLocation(); // optional, in case product is passed from navigate()
  const navigate = useNavigate();
  const [productData, setProductData] = useState({
    productName: "",
    productPrice: "",
    productDescription: "",
    productImage: ""
  });

  // Fetch product if not passed via state
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (state?.product) {
          setProductData(state.product);
        } else {
          const res = await axios.get(`http://localhost:5000/product/${id}`);
          setProductData(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch product", error);
      }
    };
    fetchProduct();
  }, [id, state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/product/${id}`,
        productData,
        { withCredentials: true }
      );
      navigate("/seller-products");
    } catch (error) {
      console.error("Error updating product", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Product Name</label>
          <input
            type="text"
            name="productName"
            value={productData.productName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Product Price</label>
          <input
            type="text"
            name="productPrice"
            value={productData.productPrice}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            name="productDescription"
            value={productData.productDescription}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows="4"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-medium">Image URL</label>
          <input
            type="text"
            name="productImage"
            value={productData.productImage}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProductPage;
