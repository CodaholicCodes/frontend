"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import React, { SubmitEventHandler, useRef } from 'react';
import Link from "next/link";

const Page = () => {
    const router = useRouter();
    const emailRef = useRef<HTMLInputElement>(null);
    const passRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleLogin: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            let response = await fetch('http://[::1]:3002/login', {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailRef.current?.value,
                    pass: passRef.current?.value
                })
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                router.push("/");
            } else {
                const data = await response.json();
                setError(data.message || "Invalid credentials");
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : "Connection failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6 border border-gray-100">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-cyan-900">Welcome Back</h1>
                    <p className="text-gray-500 mt-2 text-sm">Please enter your details to sign in</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                            <p className="text-red-700 text-xs font-medium">{error}</p>
                        </div>
                    )}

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
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-600">
                    Don't have an account? <Link href="/signup"  className="text-cyan-600 cursor-pointer hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    )
}

export default Page;