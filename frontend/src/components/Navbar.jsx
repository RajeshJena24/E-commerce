import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import avatar from '../assets/default-avatar.png'; // ✅ import your image

const Navbar = () => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  let user = null;

  try {
    const userData = localStorage.getItem("user");
    if (userData && userData !== "undefined") {
      user = JSON.parse(userData);
    }
  } catch (err) {
    console.warn("Invalid JSON in localStorage for 'user'. Removing corrupted data.");
    localStorage.removeItem("user");
  }

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='bg-gray-300 px-5 py-4 m-5 rounded flex items-center justify-between'>
      <h2 className='text-black font-extrabold'>E-commerce</h2>

      <div className='flex gap-3 font-medium items-center relative'>
  <Link to='/'>Home</Link>
  <Link to='/about'>About</Link>
  <Link to='/product'>Product</Link>
  <Link to='/cart'>Cart</Link>

  {/* ✅ Show only for seller */}
  {user?.role === 'seller' && (
    <Link to='/seller-products'>My Products</Link>
  )}

  {user ? (
    <div className='relative' ref={dropdownRef}>
      <img
        src={avatar}
        alt="Profile"
        className="w-10 h-10 rounded-full object-cover cursor-pointer"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        title={user.name}
      />

      {dropdownOpen && (
        <div className='absolute right-0 mt-2 w-48 bg-white shadow-md rounded-lg z-50 p-4 text-sm'>
          <div className='mb-2'>
            <p className='font-semibold'>{user.name}</p>
            <p className='text-gray-500'>{user.email}</p>
            <p className='text-xs text-gray-400'>Role: {user.role}</p>
          </div>
          <hr className='my-2' />
          <button
            onClick={handleLogout}
            className='w-full bg-red-500 text-white py-1 px-2 rounded hover:bg-red-600'
          >
            Logout
          </button>
        </div>
      )}
    </div>
  ) : (
    <button
      className='px-4 py-2 bg-white text-black rounded'
      onClick={() => navigate('/login')}>
      Login
    </button>
  )}
</div>

    </div>
  );
};

export default Navbar;
