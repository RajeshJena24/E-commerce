import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth'; // adjust path based on your folder structure
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const Home = () => {
  const user = useAuth();
  const [products, setproduct] = useState([]);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios("http://localhost:5000/product");
        setproduct(res.data);
      }
      catch(error) {
        console.log(error);
      }
    }
    fetchProduct();
    
  }, [])
  
  return (
    <div className="p-6">
      {user && (
        <div className="bg-green-100 p-4 rounded shadow w-fit">
          <h2 className="text-xl font-semibold mb-2">Welcome, {user.name}!</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
        )}

        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
           {products.length === 0? (
              <p>No product available.</p>
            ):(
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            )}
        </div>
    </div>
  );
};

export default Home;
