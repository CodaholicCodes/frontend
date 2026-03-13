"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import React, { useRef, SubmitEventHandler } from 'react';

const SignupPage = () => {
    const router = useRouter();
    const emailRef = useRef<HTMLInputElement>(null);
    const passRef = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('http://[::1]:3002/signup', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: emailRef.current?.value,
                    pass: passRef.current?.value,
                    name: nameRef.current?.value,
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Success! Redirect to login
                router.push('/login');
            } else {
                // Server validation error (e.g., email already exists)
                setError(data.message || "Signup failed. Please try again.");
            }
        } catch (err) {
            setError("Connection to server failed.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6 border border-gray-100">
                
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-cyan-900">Create Account</h1>
                    <p className="text-gray-500 mt-2 text-sm">Join us today! It only takes a minute.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Error Alert */}
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                            <p className="text-red-700 text-xs font-medium">{error}</p>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            ref={nameRef}
                            required
                            placeholder="John Doe"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-800"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            ref={emailRef}
                            required
                            placeholder="example@gmail.com"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-800"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            ref={passRef}
                            required
                            placeholder="••••••••"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-gray-800"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md active:transform active:scale-[0.98] disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <button 
                        onClick={() => router.push('/login')} 
                        className="text-cyan-600 font-semibold cursor-pointer hover:underline"
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;