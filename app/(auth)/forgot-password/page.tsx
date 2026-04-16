'use client';
import axios from '@/lib/axios';
import { useState } from 'react';
import './forgot-password.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

    const validate = () => {
        const errors: { [key: string]: string } = {};
        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Email format is invalid';
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setStatus('');

        if (!validate()) return;

        setLoading(true);

        try {
            const response = await axios.post('/auth/password/reset', { email });
            const responseData = response.data
            if (responseData.success) {
                setStatus(responseData.data.message || 'Password reset link sent to your email.');
                setEmail('');
            }
        } catch (err: any) {
            setError(err.response?.data?.error?.message ?? 'Something went wrong. Please try again.');
            if (err.response?.data?.errors) {
                setFieldErrors(err.response.data.errors);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-password-container">
            <div className="left-section">
                <div className="left-content">
                    <h1 className="site-name">ApexStore</h1>
                    <p className="promo-text">Don't worry, it happens to the best of us. Let's get you back into your account.</p>
                    <a href="/" className="shop-button">Explore Shop</a>
                </div>
                <div className="hero-image-container">
                    <img src="/hero-banner.jpg" alt="Premium Shopping Experience" className="hero-image" />
                </div>
            </div>
            <div className="right-section">
                <div className="forgot-password-card">
                    <h2 className="title">Forgot Password</h2>
                    <p className="subtitle">Enter your email and we'll send you a reset link</p>

                    {error && <div className="server-error">{error}</div>}
                    {status && <div className="success-message">{status}</div>}

                    <form className="forgot-password-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`input-field ${fieldErrors.email ? 'input-error' : ''}`}
                            />
                            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                        </div>

                        <button type="submit" className="submit-button" disabled={loading}>
                            {loading ? <div className="spinner"></div> : 'Send Reset Link'}
                        </button>
                    </form>
                    <p className="login-link">
                        Remember your password? <a href="/login">Login</a>
                    </p>
                </div>
            </div>
        </div>
    );
}