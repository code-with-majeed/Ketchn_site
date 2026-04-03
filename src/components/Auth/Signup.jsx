// src/components/Auth/Signup.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const password = watch("password");

  // Map frontend field names to backend expected field names
  // Added confirmPassword because backend requires it for validation
  const fieldMapping = {
    name: 'name',
    email: 'email',
    password: 'password',
    confirmPassword: 'confirmPassword',   // now included
    phone: 'phone',
    companyName: 'companyName',
    address: 'address'
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Build payload using mapping (includes confirmPassword)
      const payload = Object.keys(fieldMapping).reduce((acc, key) => {
        acc[fieldMapping[key]] = data[key];
        return acc;
      }, {});

      console.log('Sending payload to backend:', payload); // Debug: verify fields

      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // Handle response (JSON or plain text)
      let result;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        result = await response.json();
      } else {
        const text = await response.text();
        throw new Error(text || 'Signup failed');
      }

      if (!response.ok) {
        throw new Error(result.message || 'Signup failed');
      }

      toast.success('Account created successfully! Please sign in.');
      reset();
      navigate('/signin');
    } catch (error) {
      toast.error(error.message || 'Signup failed. Please try again.');
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-10 md:py-18">
      <Toaster position="top-right" />
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* Full Name */}
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="Full Name"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.name && <span className="text-red-400">{errors.name.message}</span>}

          {/* Email */}
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
            })}
            placeholder="Email"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.email && <span className="text-red-400">{errors.email.message}</span>}

          {/* Password */}
          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 4,
                message: "Password must be at least 4 chars",
              },
            })}
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.password && <span className="text-red-400">{errors.password.message}</span>}

          {/* Confirm Password */}
          <input
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: (value) => value === password || "Passwords do not match",
            })}
            type="password"
            placeholder="Confirm Password"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.confirmPassword && (
            <span className="text-red-400">{errors.confirmPassword.message}</span>
          )}

          {/* Phone */}
          <input
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10,14}$/,
                message: "Invalid phone number",
              },
            })}
            placeholder="Phone"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.phone && <span className="text-red-400">{errors.phone.message}</span>}

          {/* Company Name */}
          <input
            {...register("companyName", {
              required: "Company Name is required",
            })}
            placeholder="Company Name"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.companyName && (
            <span className="text-red-400">{errors.companyName.message}</span>
          )}

          {/* Address */}
          <input
            {...register("address", { required: "Address is required" })}
            placeholder="Address"
            className="p-3 rounded bg-gray-700 text-white outline-none"
          />
          {errors.address && <span className="text-red-400">{errors.address.message}</span>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`bg-[#DF6853] hover:bg-[#b75d49] text-white font-semibold py-3 rounded mt-4 transition ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6">
          Already have an account?{' '}
          <Link
            to="/signin"
            className="text-[#DF6853] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}