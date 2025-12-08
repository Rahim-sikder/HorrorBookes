import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../Auth/AuthProvider';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !password || !confirmPassword) {
      alert('Please fill all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    login(name, password);
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-xl">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-4xl font-bold text-center mb-6">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-shadow"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-full text-sm font-bold hover:bg-red-700 hover:shadow-[0_0_10px_rgba(220,38,38,0.5)] transition"
          >
            REGISTER
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?
          <Link to="/login" className="text-black font-semibold ml-1 hover:underline">
            Login Now
          </Link>
        </p>
      </div>
    </div>
  );
};
