import { ShipWheelIcon } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'

import useLogin from '../hooks/useLogin'

const LoginPage = () => {
    const [signinData, setSigninData] = useState({
        email: '',
        password: '',
    })

    // Ban đầu sẽ viết như này:
    // const { mutate: signinMutation, isPending, error } = useMutation({
    //     mutationFn: login,
    //     onSuccess: () => {
    //         toast.success("Đăng Nhập thành công")
    //         queryClient.invalidateQueries({ queryKey: ["authUser"] });
    //     },
    //     onError: (err) => {
    //         console.log("err.response?.data?.message", err.response?.data?.message)
    //         toast.error(err.response?.data?.message || "Đăng Nhập thất bại ❌");
    //     },
    // })

    // Sau khi tối ưu
    const { isPending, error, loginMutation } = useLogin();

    const handleLogin = (e) => {
        e.preventDefault();
        loginMutation(signinData);
    }
    return (
        <div className='h-screen flex items-center justify-center' data-theme="forest">
            <div className='border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden'>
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
                        <form onSubmit={handleLogin}>
                            <div>
                                <div>
                                    <h2 className="text-xl font-semibold">Create an Account</h2>
                                    <p className="text-sm opacity-70">
                                        Join Streamify and start your language learning adventure!
                                    </p>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <div className=" form-control w-full space-y-2">
                                        <label className='label'>
                                            <span className='label-text'>Email</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder='Enter your email'
                                            className="input input-bordered w-full"
                                            value={signinData?.email}
                                            onChange={(e) => setSigninData({ ...signinData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className=" form-control w-full space-y-2">
                                        <label className='label'>
                                            <span className='label-text'>Password</span>
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="input input-bordered w-full"
                                            value={signinData?.password}
                                            onChange={(e) => setSigninData({ ...signinData, password: e.target.value })}
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary w-full"
                                        disabled={isPending}
                                    >
                                        {isPending ? (
                                            <>
                                                <span className="loading loading-spinner loading-xs"></span>
                                                Signing in...
                                            </>
                                        ) : (
                                            " Sign In"
                                        )}
                                    </button>
                                    <div className="text-center mt-4">
                                        <p className="text-sm">
                                            Don't have an account?{" "}
                                            <Link to="/signup" className="text-primary hover:underline">
                                                Create one
                                            </Link>
                                        </p>
                                    </div>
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

export default LoginPage
