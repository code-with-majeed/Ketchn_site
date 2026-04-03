import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const roleToPath = {
    admin: '/admin/dashboard',
    chef: '/chef/dashboard',
    user: '/user/dashboard',
    rider: '/rider/dashboard',
  };

  useEffect(() => {
    if (loginSuccess && user) {
      const dashboardPath = roleToPath[user.role] || '/user/dashboard';
      console.log(`Navigating to ${dashboardPath} for role ${user.role}`);
      navigate(dashboardPath, { replace: true });
      setLoginSuccess(false);
    }
  }, [loginSuccess, user, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);

    // --- DEVELOPMENT MOCK: bypass API for test accounts ---
    if (
      (data.email === 'admin@gmail.com' && data.password === '12345') ||
      (data.email === 'chef@gmail.com' && data.password === '12345') ||
      (data.email === 'rider@example.com' && data.password === '12345')
    ) {
      let role = 'user';
      if (data.email === 'admin@gmail.com') role = 'admin';
      else if (data.email === 'chef@gmail.com') role = 'chef';
      else if (data.email === 'rider@gmail.com') role = 'rider';

      const mockUser = {
        email: data.email,
        role: role,
        name: data.email.split('@')[0],
      };
      const mockToken = 'mock-jwt-token-for-development';

      login(mockUser, mockToken);
      toast.success('Logged in with mock account (development)');
      reset();
      setLoginSuccess(true);
      setLoading(false);
      return;
    }
    // --- END MOCK ---

    // Normal API authentication
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, password: data.password }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Login failed');
      }

      const userData = result.data?.user || result.user;
      const token = result.data?.token || result.token;

      if (!userData || !token) {
        throw new Error('Invalid response from server');
      }

      // Normalise role
      if (userData.role) {
        userData.role = userData.role.toLowerCase();
      }
      if (!['admin', 'chef', 'user', 'rider'].includes(userData.role)) {
        console.warn(`Unknown role "${userData.role}", defaulting to 'user'`);
        userData.role = 'user';
      }

      login(userData, token);

      toast.success('Logged in successfully!');
      reset();
      setLoginSuccess(true);
    } catch (error) {
      toast.error(error.message || 'Login failed. Please try again.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <Toaster position="top-right" />
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Sign In</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              placeholder="Email"
              autoComplete="email"
              className="w-full p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
            {errors.email && (
              <span className="text-red-400 text-sm mt-1 block">{errors.email.message}</span>
            )}
          </div>

          <div>
            <input
              {...register('password', { required: 'Password is required' })}
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              className="w-full p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-[#DF6853]"
            />
            {errors.password && (
              <span className="text-red-400 text-sm mt-1 block">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#DF6853] hover:bg-[#b75d49] text-white font-semibold py-3 rounded mt-4 transition ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#DF6853] font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}