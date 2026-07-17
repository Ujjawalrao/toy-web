import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateEmail } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

export default function Signin() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, user } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (isSignup) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Minimum 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const payload = {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      const result = isSignup
        ? await register({
            name: formData.name.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            password: formData.password,
          })
        : await login(payload);

      if (!result.success) {
        setErrors({ submit: result.error || result.data?.message || 'Something went wrong. Try again.' });
        return;
      }

      if (result.data?.user?.role === 'admin') {
        navigate('/adminpannel');
      } else {
        navigate('/');
      }
    } catch (error) {
      setErrors({ submit: 'Something went wrong. Try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="bg-[#f6f6f6] px-4 py-6 md:py-10 overflow-x-hidden">
      <div className="w-full max-w-sm md:max-w-md mx-auto my-8 md:my-0">
        <div className="rounded-3xl border border-gray-200 bg-white p-5 md:p-7 shadow-sm">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-black text-black">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              {isSignup ? 'Create your TinyJoy account' : 'Sign in to continue shopping'}
            </p>
          </div>

          {errors.submit && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-black">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
                    errors.name ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-black'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-black">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
                  errors.email ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-black'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-black">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
                    errors.phone ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-black'
                  }`}
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-black">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
                    errors.password ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-black'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
            </div>

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-black">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
                      errors.confirmPassword ? 'border-red-300 focus:border-red-400' : 'border-gray-200 focus:border-black'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    <i className={showConfirmPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                  </button>
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
              </div>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit({ preventDefault: () => {} });
              }}
              disabled={isLoading}
              className="w-full rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isLoading ? (isSignup ? 'Creating account...' : 'Signing in...') : isSignup ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-gray-500">
            {isSignup ? 'Already have an account?' : 'New to TinyJoy?'}
            <button
              type="button"
              onClick={() => {
                setIsSignup((prev) => !prev);
                setErrors({});
              }}
              className="ml-1 font-semibold text-black underline-offset-2 hover:underline"
            >
              {isSignup ? 'Sign in' : 'Create account'}
            </button>
          </div>

          {isAuthenticated && (
            <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Logged in as <strong>{user?.name || user?.email}</strong>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}