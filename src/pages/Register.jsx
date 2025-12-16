// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { useNavigate, Link } from 'react-router-dom';
// import axiosInstance from '../utils/axiosInstance';
// import Input from '../components/Input';
// import Button from '../components/Button';

// function Register() {
//     const { register, handleSubmit } = useForm();
//     const navigate = useNavigate();
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     const createAccount = async (data) => {
//         setError("");
//         setLoading(true);
//         try {
//             const formData = new FormData();
            
//             // FIX: "fullname" matches the key in register() below
//             formData.append("fullname", data.fullname); 
//             formData.append("email", data.email);
//             formData.append("username", data.username);
//             formData.append("password", data.password);
            
//             // File Handling
//             if (data.avatar && data.avatar[0]) {
//                 formData.append("avatar", data.avatar[0]);
//             }
//             if (data.coverImage && data.coverImage[0]) {
//                 formData.append("coverImage", data.coverImage[0]);
//             }

//             await axiosInstance.post("/users/register", formData, {
//                 headers: { "Content-Type": "multipart/form-data" }
//             });

//             // Redirect to Login on success
//             navigate("/login");
            
//         } catch (error) {
//             console.error("Registration Error:", error);
//             setError(error.response?.data?.message || "Registration failed");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className='flex items-center justify-center min-h-screen bg-bgLight'>
//             <div className='w-full max-w-lg bg-cardWhite rounded-xl p-10 border border-gray-100 shadow-sm'>
//                 <h2 className='text-center text-3xl font-bold text-textMain'>Create Account</h2>
//                 <p className='mt-2 text-center text-base text-textLight'>
//                     Already have an account?&nbsp;
//                     <Link to="/login" className='font-medium text-primary hover:underline'>
//                         Sign In
//                     </Link>
//                 </p>
//                 {error && <p className="text-red-600 mt-8 text-center bg-red-50 p-2 rounded">{error}</p>}

//                 <form onSubmit={handleSubmit(createAccount)} className='mt-8 space-y-5'>
                    
//                     {/* FIX: Changed "fullName" to "fullname" to match backend expectation */}
//                     <Input 
//                         label="Full Name" 
//                         placeholder="John Doe" 
//                         {...register("fullname", { required: true })} 
//                     />
                    
//                     <Input 
//                         label="Username" 
//                         placeholder="johnny" 
//                         {...register("username", { required: true })} 
//                     />
                    
//                     <Input 
//                         label="Email" 
//                         type="email" 
//                         placeholder="john@example.com" 
//                         {...register("email", { required: true })} 
//                     />
                    
//                     <Input 
//                         label="Password" 
//                         type="password" 
//                         placeholder="******" 
//                         {...register("password", { required: true })} 
//                     />
                    
//                     <div className="grid grid-cols-2 gap-4">
//                         <Input 
//                             label="Avatar" 
//                             type="file" 
//                             accept="image/*" 
//                             {...register("avatar", { required: true })} 
//                             className="py-2" 
//                         />
//                         <Input 
//                             label="Cover Image" 
//                             type="file" 
//                             accept="image/*" 
//                             {...register("coverImage")} 
//                             className="py-2" 
//                         />
//                     </div>

//                     <Button type="submit" className="w-full" disabled={loading}>
//                         {loading ? "Creating..." : "Create Account"}
//                     </Button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default Register;

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import Input from '../components/Input';
import Button from '../components/Button';

// Thematic Image (Different tone for Register)
const REGISTER_IMAGE = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

function Register() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const createAccount = async (data) => {
        setError("");
        setLoading(true);
        try {
            const formData = new FormData();
            
            formData.append("fullname", data.fullname); 
            formData.append("email", data.email);
            formData.append("username", data.username);
            formData.append("password", data.password);
            
            // File Handling
            if (data.avatar && data.avatar[0]) {
                formData.append("avatar", data.avatar[0]);
            }
            if (data.coverImage && data.coverImage[0]) {
                formData.append("coverImage", data.coverImage[0]);
            }

            await axiosInstance.post("/users/register", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            navigate("/login");
            
        } catch (error) {
            console.error("Registration Error:", error);
            setError(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
       <div className='min-h-screen flex w-full'>
            
            {/* LEFT SIDE: Form Section (Scrollable) */}
            {/* FIX 1: Removed 'flex flex-col justify-center' from here */}
            <div className='w-full lg:w-1/2 h-screen overflow-y-auto bg-white'>
                
                {/* FIX 2: Added this wrapper. 
                    min-h-full ensures it stretches to full height.
                    justify-center centers it if content is short.
                    py-12 ensures padding at top/bottom if content is long. */}
                <div className="min-h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12">
                    
                    <div className='w-full max-w-md mx-auto'>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-primary mb-2">SkySocial</h1>
                            <h2 className='text-3xl font-bold text-textMain'>Create Account</h2>
                            <p className='mt-2 text-textLight'>
                                Already have an account?&nbsp;
                                <Link to="/login" className='font-medium text-primary hover:underline'>
                                    Sign In
                                </Link>
                            </p>
                        </div>

                        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm mb-6 border border-red-100">{error}</div>}

                        <form onSubmit={handleSubmit(createAccount)} className='space-y-4'>
                            
                            <Input 
                                label="Full Name" 
                                placeholder="John Doe" 
                                {...register("fullname", { required: true })} 
                            />
                            
                            <Input 
                                label="Username" 
                                placeholder="johnny" 
                                {...register("username", { required: true })} 
                            />
                            
                            <Input 
                                label="Email" 
                                type="email" 
                                placeholder="john@example.com" 
                                {...register("email", { required: true })} 
                            />
                            
                            <Input 
                                label="Password" 
                                type="password" 
                                placeholder="******" 
                                {...register("password", { required: true })} 
                            />
                            
                            {/* File Inputs Grid */}
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text font-medium mb-1 inline-block">Avatar *</span>
                                    </label>
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="file-input file-input-bordered file-input-primary w-full text-xs" 
                                        {...register("avatar", { required: true })} 
                                    />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label">
                                        <span className="label-text font-medium mb-1 inline-block">Cover Image</span>
                                    </label>
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="file-input file-input-bordered file-input-ghost w-full text-xs" 
                                        {...register("coverImage")} 
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button type="submit" className="w-full py-3" disabled={loading}>
                                    {loading ? "Creating Account..." : "Create Account"}
                                </Button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

            {/* RIGHT SIDE: Image Section */}
            <div className='hidden lg:block w-1/2 relative bg-gray-900'>
                <img 
                    src={REGISTER_IMAGE} 
                    alt="Register Background" 
                    className="absolute inset-0 w-full h-full object-cover opacity-90" 
                />
                <div className="absolute inset-0 bg-indigo-900/30 mix-blend-multiply"></div>
            </div>

        </div>
    );
}

export default Register;