import axios from 'axios';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Login = () => {
        const navigate = useNavigate()
        const [data, setdata] = useState({
            email:'',
            password:''
        })

        const loginUser = async (e) => {
          e.preventDefault();
          const { email, password } = data;

          try {
            const res = await axios.post('http://localhost:5000/user/login', {
              email, password
            }, { withCredentials: true });

            if (res.data.error) {
              toast.error(res.data.error);
            } else {
              localStorage.setItem("user", JSON.stringify(res.data));
              setdata({ email: '', password: '' });
              toast.success('Login successful');

              if (res.data.role === 'seller') {
                navigate('/seller-products');
              } else {
                navigate('/');
              }
            }
          } catch (error) {
            console.log(error);
            if (error.response?.data?.error) {
              toast.error(error.response.data.error);
            } else {
              toast.error("Something went wrong. Please try again.");
            }
          }
        };

  return (
    <div className='flex items-center justify-center min-h-screen'>
     <div className='shadow-md bg-amber-200 p-8 rounded-lg w-[350px]'>
        <h1 className='text-center font-extrabold text-2xl mb-5'>Login</h1>
        <div className='space-y-3'>
            <form onSubmit={loginUser}>
                <div>
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                        value={data.email}
                        onChange={(e)=>setdata({ ...data, email:e.target.value})}
                        className='w-full px-5 py-3 rounded border'
                        type="text"
                    placeholder='Enter you email' />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Password</label>
                    <input
                    value={data.password}
                    onChange={(e)=>setdata({ ...data, password:e.target.value})}
                    className='w-full px-5 py-3 rounded border'
                    type="text"
                    placeholder='Enter you password' />
                </div>
                <button type='submit' className='px-4 py-3 bg-white mt-3 rounded-lg'>Login</button>
            </form>
        </div>
    </div>
   </div>
  )
}

export default Login