import React, { useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import InputField from '../ui/InputField';
import Button from '../ui/Button';
import Tabs from '../ui/Tabs';

const AuthPage = ({ isSignUp, setIsSignUp, onAuthenticate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleSubmit = async () => {
    const newErrors = {};
    const storedUsers = JSON.parse(localStorage.getItem('stackguard_users')) || {};

    if (!validateEmail(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignUp) {
      // Sign Up Validation
      if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (storedUsers[email]) {
        newErrors.email = 'Email already registered';
      }
    } else {
      // Sign In Validation
      if (!storedUsers[email]) {
        newErrors.email = 'Email not found. Please sign up first.';
      } else if (storedUsers[email] !== password) {
        newErrors.password = 'Incorrect password';
      }
    }

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      setTimeout(() => {
        if (isSignUp) {
          // Store the user on sign up
          const updatedUsers = JSON.parse(localStorage.getItem('stackguard_users')) || {};
          updatedUsers[email] = password;
          localStorage.setItem('stackguard_users', JSON.stringify(updatedUsers));
          
          // Show success message and reset form
          setSignupSuccess(true);
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setErrors({});
          setLoading(false);
          
          // Auto-switch to sign in after 2 seconds
          setTimeout(() => {
            setSignupSuccess(false);
            setIsSignUp(false);
          }, 2000);
        } else {
          // Sign in - proceed to config page
          onAuthenticate(email, password);
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setErrors({});
          setLoading(false);
        }
      }, 800);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-slate-200 to-slate-300 items-center justify-center p-8">
        <div className="text-center">
          <svg className="w-24 h-24 mx-auto mb-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="0.5"/>
            <path d="M12 5V15M9 10H15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <h2 className="text-2xl font-semibold text-slate-700">StackGuard</h2>
          <p className="text-slate-600 mt-2">Secure your workflow</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6 lg:hidden">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15 8H20L16 12L17 18L12 15L7 18L8 12L4 8H9L12 2Z" fill="#7C3AED" stroke="#7C3AED" strokeWidth="0.5"/>
                <path d="M12 5V15M9 10H15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="font-semibold text-slate-900">StackGuard</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Welcome to StackGuard
            </h1>
            <p className="text-slate-600">
              Secure your configuration with advanced security measures
            </p>
          </div>

          {/* Success Message */}
          {signupSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium text-sm">
                ✅ Account created successfully! Redirecting to sign in...
              </p>
            </div>
          )}

          {/* Tabs */}
          {!signupSuccess && (
            <>
              <Tabs
                tabs={[
                  { id: 'signin', label: 'Sign In' },
                  { id: 'signup', label: 'Sign Up' },
                ]}
                active={isSignUp ? 'signup' : 'signin'}
                onChange={(id) => {
                  setIsSignUp(id === 'signup');
                  setErrors({});
                }}
              />

              {/* Form */}
              <div className="space-y-4">
                <InputField
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  icon={Mail}
                  error={errors.email}
                  disabled={loading}
                />

                <InputField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  icon={Lock}
                  error={errors.password}
                  disabled={loading}
                />

                {isSignUp && (
                  <InputField
                    label="Confirm Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    icon={Lock}
                    error={errors.confirmPassword}
                    disabled={loading}
                  />
                )}

                <Button 
                  onClick={handleSubmit} 
                  variant="primary" 
                  loading={loading} 
                  className="mt-6"
                >
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </Button>
              </div>

              {/* Footer */}
              <p className="text-center text-sm text-slate-600 mt-6">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setErrors({});
                  }}
                  className="text-purple-600 hover:text-purple-700 font-medium"
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;