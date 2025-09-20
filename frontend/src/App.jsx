import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Signup from './pages/Signup'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Login'
import SellerProductPage from './pages/SellerProductPage';
import CreateProductPage from './pages/CreateProductPage';
import ProductDetails from './pages/ProductDetails'
import EditProductPage from './pages/EditProductPage'



const App = () => {
  return (
    <div>
      <Navbar />
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login /> } />
        <Route path='/' element={<Home />} />
        <Route path='/seller-products' element={<SellerProductPage />} /> {/* ✅ Add this */}
        <Route path="/create-product" element={<CreateProductPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/edit-product/:id" element={<EditProductPage />} />
      </Routes>
    </div>
  )
}

export default App