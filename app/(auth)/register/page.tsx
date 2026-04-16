'use client';
import axios from '@/lib/axios';
import { useState } from 'react';
import './register.css';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { saveSession } from '../login/actions';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();
    const { refreshUser } = useAuth();

    const validate = () => {
        const errors: { [key: string]: string } = {};
        if (!name.trim()) errors.name = 'Name is required';
        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Email format is invalid';
        }
        if (!password) {
            errors.password = 'Password is required';
        } else if (password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
        }
        if (password !== confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!validate()) return;

        setLoading(true);

        try {
            const response = await axios.post('/auth/register', {
                name,
                email,
                password,
            });

            const result = response.data;

            if (result.success) {
                // Clear form on success
                setName('');
                setEmail('');
                setPassword('');
                setConfirmPassword('');

                const login_response = await axios.post('/auth/login', {
                    email, password
                });
                const login_result = await login_response.data;

                if (login_result.success) {
                    setSuccess("Registration successfull");

                    const token = login_result.data?.access_token;
                    const user = login_result.data?.user;

                    localStorage.setItem('access_token', token);
                    localStorage.setItem('role', user.role);

                    await saveSession(login_result.data.access_token, login_result.data.user?.role);

                    await refreshUser();

                    if (user.role == "admin") {
                        router.push("/admin/dashboard");
                    } else {
                        router.push("/");
                    }
                }
            }
        } catch (err: any) {
            setError(err.parsedMessage || err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="left-section">
                <div className="left-content">
                    <h1 className="site-name">ApexStore</h1>
                    <p className="promo-text">Experience the future of premium shopping with ApexStore. Curated collections, lightning-fast delivery.</p>
                    <a href="/" className="shop-button">Explore Shop</a>
                </div>
                <div className="hero-image-container">
                    <img src="/hero-banner.jpg" alt="Premium Shopping Experience" className="hero-image" />
                </div>
            </div>
            <div className="right-section">
                <div className="register-card">
                    <h2 className="title">Register your account</h2>
                    <p className="subtitle">Enter details below to register your account</p>

                    {error && <div className="server-error">{error}</div>}
                    {success && <div className="success-message">{success}</div>}

                    <form className="register-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={`input-field ${fieldErrors.name ? 'input-error' : ''}`}
                            />
                            {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
                        </div>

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
                            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
                        </div>

                        <div className="input-group">
                            <div className="input-wrapper">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Confirm Password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={`input-field ${fieldErrors.confirmPassword ? 'input-error' : ''}`}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showConfirmPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                    )}
                                </button>
                            </div>
                            {fieldErrors.confirmPassword && <span className="field-error">{fieldErrors.confirmPassword}</span>}
                        </div>

                        <button type="submit" className="submit-button" disabled={loading}>
                            {loading ? <div className="spinner"></div> : 'Submit'}
                        </button>
                    </form>
                    <p className="login-link">
                        If you already have an account? <a href="/login">Login</a>
                    </p>
                </div>
            </div>
        </div>
    );
}