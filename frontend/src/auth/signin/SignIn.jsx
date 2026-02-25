import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  Building,
  GraduationCap,
  Briefcase,
  Crown,
  EyeOff,
  Eye,
} from 'lucide-react';

const SignIn = () => {
  const [role, setRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Function to handle the form submission
  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate a successful login by setting the token and role in local storage.
    localStorage.setItem('token', 'roriri-erp-solutions');
    localStorage.setItem('role', role);

    // Navigate to the dashboard after a successful login
    navigate('/dashboard');
  };

  // Function to toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Helper function to get the correct icon for the selected role
  const getRoleIcon = (currentRole) => {
    switch (currentRole) {
      case 'admin':
      case 'superAdmin':
        return <Crown className="mr-2 h-5 w-5 text-gray-400" />;
      case 'employee':
        return <Briefcase className="mr-2 h-5 w-5 text-gray-400" />;
      case 'student':
        return <GraduationCap className="mr-2 h-5 w-5 text-gray-400" />;
      default:
        return <User className="mr-2 h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans antialiased">
      {/* Left side with image and text */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 items-center justify-center p-10 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url(https://source.unsplash.com/random/1600x900?technology,office)' }}></div>
        <div className="z-10 text-white text-center animate-fade-in-up">
          <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">RORIRI ERP</h1>
          <p className="text-xl font-light leading-relaxed drop-shadow-lg">
            Revolutionize your business operations with our comprehensive enterprise resource planning solution. RORIRI ERP seamlessly integrates your processes for enhanced efficiency and growth.
          </p>
        </div>
      </div>

      {/* Right side with login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white shadow-xl rounded-l-3xl">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-4xl font-extrabold text-indigo-600">RORIRI ERP</h1>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">Welcome Back!</h2>
          <p className="text-sm text-gray-500 text-center mb-8">Sign in to your account to continue</p>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300"
                />
              </div>
            </div>

            {/* Password Field with Toggle */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                </button>
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  {getRoleIcon(role)}
                </div>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-300 bg-white"
                >
                  <option value="user">User</option>
                  <option value="intern">Intern</option>
                  <option value="student">Student</option>
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                  <option value="superAdmin">Super Admin</option>
                </select>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot your password?</a>
              </div>
            </div>

            {/* Sign In Button */}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300"
              >
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;