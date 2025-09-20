// Signup.jsx
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { auth, provider } from '../firebase'
import { signInWithPopup } from 'firebase/auth'

const Signup = () => {
  const navigate = useNavigate();
  const [data, setdata] = useState({
    name: '',
    email: '',
    role: '',
    password: ''
  });

  const signupUser = async (e) => {
    e.preventDefault();
    const { name, email, role, password } = data;

    try {
      const { data: responseData } = await axios.post('http://localhost:5000/user/signup',
        { name, email, role, password },
        { withCredentials: true }
      );

      if (responseData.error) {
        toast.error(responseData.message);
        return;
      }

      localStorage.setItem('user', JSON.stringify(responseData));
      setdata({ name: '', email: '', role: '', password: '' });
      toast.success('Signup successful');

      if (responseData.role === 'seller') {
        navigate('/seller-products');
      } else {
        navigate('/');
      }

    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.error || "Something went wrong.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();
      console.log("google token", token);

      // Optional: send token to your backend to log in / create user
      const res = await axios.post('http://localhost:5000/user/google-auth', {
        token
      }, { withCredentials: true });

      localStorage.setItem('user', JSON.stringify(res.data));
      toast.success('Google login successful');

      if (res.data.role === 'seller') {
        navigate('/seller-products');
      } else {
        navigate('/');
      }

    } catch (error) {
      console.error(error);
      toast.error("Google login failed");
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen'>
      <div className='shadow-md bg-gray-300 p-8 rounded-lg w-[350px]'>
        <h1 className='text-center font-extrabold text-2xl mb-5'>Signup</h1>
        <div className='space-y-3'>
          <form onSubmit={signupUser}>
            {/* Form fields here... */}
            {/* (same as yours) */}
            <div>
              <label className="block mb-1 font-medium">Username</label>
              <input
                value={data.name}
                onChange={(e) => setdata({ ...data, name: e.target.value })}
                className='w-full px-5 py-3 rounded border'
                type="text"
                placeholder='Enter your name' />
            </div>
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                value={data.email}
                onChange={(e) => setdata({ ...data, email: e.target.value })}
                className='w-full px-5 py-3 rounded border'
                type="email"
                placeholder='Enter your email' />
            </div>
            <div>
              <label className="block mb-1 font-medium">Select Role:</label>
              <select
                value={data.role}
                onChange={(e) => setdata({ ...data, role: e.target.value })}
                className="w-full px-5 py-3 rounded border"
                required
              >
                <option value="" disabled>Select a role</option>
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                value={data.password}
                onChange={(e) => setdata({ ...data, password: e.target.value })}
                className='w-full px-5 py-3 rounded border'
                type="password"
                placeholder='Enter your password' />
            </div>
            <button type='submit' className='px-4 py-3 bg-red-400 mt-3 w-full rounded-lg'>Sign Up</button>
          </form>

          {/* Google Auth Button */}
          <button
            onClick={handleGoogleLogin}
            className='px-4 py-3 bg-white border mt-2 w-full rounded-lg flex items-center justify-center gap-2'
          >
            <img src="/google-logo.png" alt="google" className="w-5 h-5" />
            Continue with Google
          </button>

          <p className="text-center">
            Already have an account? <Link className='underline text-blue-500' to='/login'>Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup;
