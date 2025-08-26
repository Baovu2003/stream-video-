import React, { useState } from 'react'
import { ShipWheelIcon } from "lucide-react";
import { Toaster } from 'react-hot-toast'
import { Link } from 'react-router';
import useSignup from '../hooks/useSignup';

const SignUpPage = () => {
    const [signupData, setSignupData] = useState({
        fullName: '',
        email: '',
        password: '',
    })
    // Lúc đầu:
    // const queryClient = useQueryClient();
    // const { mutate: signupMutation, isPending, error } = useMutation({
    //     mutationFn: signup,
    //     onSuccess: () => {
    //         toast.success("Đăng kí thành công")
    //         queryClient.invalidateQueries({ queryKey: ["authUser"] });
    //     },
    //     onError: (err) => {
    //         console.log("err.response?.data?.message", err.response?.data?.message)
    //         toast.error(err.response?.data?.message || "Đăng ký thất bại ❌");
    //     },
    // });

    // Tối ưu:
    const { signupMutation, isPending, error } = useSignup();
    const handleSignup = (e) => {
        e.preventDefault();
        console.log("signupData", signupData);
        signupMutation(signupData);
    };

    return (

        <div className='h-screen flex items-center justify-center' data-theme="forest">
            <Toaster />
            <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
                {/* SignUp FORM - LEFT side */}
                <div className='w-full lg:w-1/2 p-8 flex flex-col'>
                    {/* Logo */}
                    <div className='mb-4 flex items-center gap-2 mb-6'>
                        <ShipWheelIcon className="size-9 text-primary" />
                        <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            Streamify
                        </span>
                    </div>
                    {error && (
                        <div className="alert alert-error shadow-lg mb-4">
                            {error.response?.data?.message || error.message}
                        </div>
                    )}

                    <div>
                        <form onSubmit={handleSignup}>
                            <div>
                                <div>
                                    <h2 className="text-xl font-semibold">Create an Account</h2>
                                    <p className="text-sm opacity-70">
                                        Join Streamify and start your language learning adventure!
                                    </p>
                                </div>
                                <div className='space-y-4'>
                                    <div className='form-control w-full'>
                                        <label className="label">
                                            <span className="label-text">Full Name</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter your full name"
                                            className="input input-bordered w-full"
                                            value={signupData.fullName}
                                            onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                                        />
                                    </div>
                                    <div className='form-control w-full'>
                                        <label className="label">
                                            <span className="label-text">Email</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            className="input input-bordered w-full"
                                            value={signupData.email}
                                            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                                        />
                                    </div>
                                    {/* PASSWORD */}
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Password</span>
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="********"
                                            className="input input-bordered w-full"
                                            value={signupData.password}
                                            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                                            required
                                        />
                                        <p className="text-xs opacity-70 mt-1">
                                            Password must be at least 6 characters long
                                        </p>
                                    </div>
                                    <div className="form-control">
                                        <label className="label cursor-pointer justify-start gap-2">
                                            <input type="checkbox" className="checkbox checkbox-sm" required />
                                            <span className="text-xs leading-tight">
                                                I agree to the{" "}
                                                <span className="text-primary hover:underline">terms of service</span> and{" "}
                                                <span className="text-primary hover:underline">privacy policy</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                                <button className="btn btn-primary w-full" type="submit">
                                    {isPending ? (
                                        <>
                                            <span className="loading loading-spinner loading-xs"></span>
                                            Loading...
                                        </>
                                    ) : (
                                        "Create Account"
                                    )}
                                </button>
                                <div>
                                    <p className="text-sm text-center mt-4">
                                        Already have an account?{" "}
                                        <Link to="/login" className="text-primary hover:underline">
                                            Sign in
                                        </Link>
                                    </p>
                                </div>
                            </div>

                        </form>
                    </div>

                </div>

                {/*SIGNUP FORM - RIGHT SIDE */}
                <div className='hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center'>
                    <div className=''>
                        <div className=' aspect-square'>
                            <img src="/i.png" alt="Language connection illustration" className="w-full h-full" />

                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default SignUpPage
