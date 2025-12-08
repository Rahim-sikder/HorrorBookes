import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../Auth/AuthProvider';

export const LoginPage = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      alert('Please enter mobile/email and password');
      return;
    }

    if (login(identifier, password)) {
      navigate('/');
    } else {
      alert('Invalid login');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <div className="bg-white shadow-lg rounded-lg p-6  transition-shadow duration-300">
        <h2 className="text-4xl font-bold text-center mb-6">Log in</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile or Email<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter your mobile or email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
              required
            />
          </div>

          <div className="text-right text-sm text-gray-600">
            <button type="button" className="hover:underline">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-full text-sm font-bold hover:bg-red-700 hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition"
          >
            LOGIN
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-600">
          Not yet Registered?
          <Link to="/register" className="text-blue-600 font-semibold ml-1 hover:underline">
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
};
