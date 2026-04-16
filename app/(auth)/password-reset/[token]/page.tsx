'use client';
import axios from '@/lib/axios';
import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import './password-reset.css';

export default function PasswordReset() {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [password_confirmation, setPasswordConfirmation] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const emailParam = searchParams.get('email');
        if (emailParam) {
            setEmail(emailParam);
        }
    }, [searchParams]);

    const validate = () => {
        const errors: { [key: string]: string } = {};
        if (!email.trim()) errors.email = 'Email is required';
        if (!password) {
            errors.password = 'Password is required';
        } else if (password.length < 6) {
            errors.password = 'Password must be at least 8 characters';
        }
        if (password !== password_confirmation) {
            errors.password_confirmation = 'Passwords do not match';
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setStatus('');

        if (!validate()) return;

        if (!params.token) {
            setError("Invalid or missing reset token.");
            return;
        }

        const decodedToken = decodeURIComponent(params.token as string);
        console.log("Token from params:", params.token);

        setLoading(true);

        try {
            const response = await axios.post('/auth/password/reset/confirm', {
                token: decodedToken,
                new_password: password,
            });
            setStatus(response.data.status || 'Your password has been reset successfully.');

            // Redirect to login after a short delay
            setTimeout(() => {
                router.push('/login');
            }, 3000);
        } catch (err: any) {
            setError(err.response?.data?.message ?? 'Reset failed. Please try again.');
            if (err.response?.data?.errors) {
                setFieldErrors(err.response.data.errors);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="reset-password-container">
            <div className="left-section">
                <div className="left-content">
                    <h1 className="site-name">ApexStore</h1>
                    <p className="promo-text">One step away from regaining access to your premium shopping experience.</p>
                    <a href="/" className="shop-button">Explore Shop</a>
                </div>
                <div className="hero-image-container">
                    <img src="/hero-banner.jpg" alt="Premium Shopping Experience" className="hero-image" />
                </div>
            </div>
            <div className="right-section">
                <div className="reset-password-card">
                    <h2 className="title">Reset Password</h2>
                    <p className="subtitle">Enter your new password below</p>

                    {error && <div className="server-error">{error}</div>}
                    {status && <div className="success-message">{status}</div>}

                    <form className="reset-password-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                readOnly
                                className="input-field readonly"
                            />
                        </div>

                        <div className="input-group">
                            <div className="input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="New Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`input-field ${fieldErrors.password ? 'input-error' : ''}`}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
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
                            <input
                                type="password"
                                placeholder="Confirm New Password"
                                value={password_confirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                className={`input-field ${fieldErrors.password_confirmation ? 'input-error' : ''}`}
                            />
                            {fieldErrors.password_confirmation && <span className="field-error">{fieldErrors.password_confirmation}</span>}
                        </div>

                        <button type="submit" className="submit-button" disabled={loading}>
                            {loading ? <div className="spinner"></div> : 'Reset Password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
