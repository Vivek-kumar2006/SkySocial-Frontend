// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { useNavigate, Link } from 'react-router-dom';
// import axiosInstance from '../utils/axiosInstance';
// import { useAuth } from '../context/AuthContext';
// import Input from '../components/Input';
// import Button from '../components/Button';

// function Login() {
//     const { register, handleSubmit } = useForm();
//     const navigate = useNavigate();
//     const { login } = useAuth();
//     const [error, setError] = useState("");

//     const handleLogin = async (data) => {
//         setError("");
//         try {
//             const response = await axiosInstance.post("/users/login", data);
//             if (response.data.data) {
//                 // response.data.data should contain { user, accessToken }
//                 login(response.data.data.user, response.data.data.accessToken);
//                 navigate("/");
//             }
//         } catch (error) {
//             setError(error.response?.data?.message || "Login failed");
//         }
//     };

//     return (
//         <div className='flex items-center justify-center min-h-screen bg-bgLight'>
//             <div className='w-full max-w-md bg-cardWhite rounded-xl p-10 border border-gray-100 shadow-sm'>
//                 <h2 className='text-center text-3xl font-bold text-textMain'>Welcome Back</h2>
//                 <p className='mt-2 text-center text-base text-textLight'>
//                     Don't have an account?&nbsp;
//                     <Link to="/register" className='font-medium text-primary hover:underline'>
//                         Sign Up
//                     </Link>
//                 </p>
//                 {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

//                 <form onSubmit={handleSubmit(handleLogin)} className='mt-8'>
//                     <Input label="Email" type="email" placeholder="Enter your email" {...register("email", { required: true })} />
//                     <Input label="Password" type="password" placeholder="Enter your password" {...register("password", { required: true })} />
                    
//                     <Button type="submit" className="w-full mt-4">Sign In</Button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default Login;

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

// Thematic Image
const LOGIN_IMAGE = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

function Login() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (data) => {
        setError("");
        setLoading(true);
        try {
            const response = await axiosInstance.post("/users/login", data);
            // Handle both structure possibilities just to be safe
            const responseData = response.data.data || response.data;
            
            if (responseData) {
                // Ensure we extract user and token correctly
                const user = responseData.user || responseData;
                const token = responseData.accessToken; 
                
                login(user, token);
                navigate("/");
            }
        } catch (error) {
            console.error("Login Error:", error);
            setError(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen flex w-full'>
            
            {/* LEFT SIDE: Form Section */}
            <div className='w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white'>
                <div className='w-full max-w-md mx-auto'>
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-primary mb-2">SkySocial</h1>
                        <h2 className='text-3xl font-bold text-textMain'>Welcome Back</h2>
                        <p className='mt-2 text-textLight'>
                            Don't have an account?&nbsp;
                            <Link to="/register" className='font-medium text-primary hover:underline'>
                                Sign Up
                            </Link>
                        </p>
                    </div>

                    {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm mb-6 border border-red-100">{error}</div>}

                    <form onSubmit={handleSubmit(handleLogin)} className='space-y-5'>
                        <Input 
                            label="Email" 
                            type="email" 
                            placeholder="Enter your email" 
                            {...register("email", { required: true })} 
                        />
                        <Input 
                            label="Password" 
                            type="password" 
                            placeholder="Enter your password" 
                            {...register("password", { required: true })} 
                        />
                        
                        <div className="pt-2">
                            <Button type="submit" className="w-full py-3" disabled={loading}>
                                {loading ? "Signing In..." : "Sign In"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

            {/* RIGHT SIDE: Image Section */}
            <div className='hidden lg:block w-1/2 relative bg-gray-900'>
                <img 
                    src={LOGIN_IMAGE} 
                    alt="Login Background" 
                    className="absolute inset-0 w-full h-full object-cover opacity-90" 
                />
                {/* Overlay for better text contrast if you add text later */}
                <div className="absolute inset-0 bg-indigo-900/30 mix-blend-multiply"></div>
            </div>

        </div>
    );
}

export default Login;