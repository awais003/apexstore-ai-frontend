'use client';
import axios from '@/lib/axios';
import { useState } from 'react';
import './login.css';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { saveSession } from './actions';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();
    const { refreshUser } = useAuth();

    const validate = () => {
        const errors: { [key: string]: string } = {};
        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Email format is invalid';
        }
        if (!password) {
            errors.password = 'Password is required';
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!validate()) return;

        setLoading(true);

        try {
            const response = await axios.post('/auth/login', {
                email, password
            });
            const result = await response.data;

            if (result.success) {
                const token = result.data?.access_token;
                const user = result.data?.user;

                localStorage.setItem('access_token', token);
                localStorage.setItem('role', user.role);

                await saveSession(result.data.access_token, result.data.user?.role);

                await refreshUser();

                if (user.role == "admin") {
                    router.push("/admin/dashboard");
                } else {
                    router.push("/");
                }
            }
        } catch (err: any) {
            setError(err.parsedMessage || err.response?.data?.error?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="left-section">
                <div className="left-content">
                    <h1 className="site-name">ApexStore</h1>
                    <p className="promo-text">Welcome back! Sign in to continue your premium shopping experience.</p>
                    <a href="/" className="shop-button">Explore Shop</a>
                </div>
                <div className="hero-image-container">
                    <img src="/hero-banner.jpg" alt="Premium Shopping Experience" className="hero-image" />
                </div>
            </div>
            <div className="right-section">
                <div className="login-card">
                    <h2 className="title">Login to your account</h2>
                    <p className="subtitle">Enter credentials to access your account</p>

                    {error && <div className="server-error">{error}</div>}

                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`input-field ${fieldErrors.email ? 'input-error' : ''}`}
                            />
                            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                        </div>

                        <div className="input-group">
                            <div className="input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`input-field ${fieldErrors.password ? 'input-error' : ''}`}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                    )}
                                </button>
                            </div>
                            <div className="field-actions">
                                {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
                                <a href="/forgot-password" title="Forgot password link" className="forgot-password-link">Forgot password?</a>
                            </div>
                        </div>

                        <button type="submit" className="submit-button" disabled={loading}>
                            {loading ? <div className="spinner"></div> : 'Login'}
                        </button>
                    </form>
                    <p className="register-link">
                        Don't have an account? <a href="/register">Register</a>
                    </p>
                </div>
            </div>
        </div>
    );
}