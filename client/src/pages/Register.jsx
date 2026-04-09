import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, User, Mail, Lock, Activity, Ruler, Weight } from 'lucide-react';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', age: '', weight: '', height: '', goal: 'Maintain'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({
        ...formData,
        age: Number(formData.age),
        weight: Number(formData.weight),
        height: Number(formData.height)
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1571019614242-c5c5adee9f50?q=80&w=2051&auto=format&fit=crop')] bg-cover bg-center py-12">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
      
      <div className="relative z-10 bg-white/10 dark:bg-gray-900/60 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 text-white mb-2 shadow-lg shadow-emerald-500/30">
            <Flame size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white">Create Account</h2>
          <p className="text-gray-300 mt-1 text-sm">Join NutriAI to start your transformation</p>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/50 text-red-100 p-3 rounded-xl mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
            </div>
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="relative">
              <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="number" name="age" placeholder="Age" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-2 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
            </div>
            <div className="relative">
              <Weight className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="number" name="weight" placeholder="Weight (kg)" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-2 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
            </div>
            <div className="relative">
              <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="number" name="height" placeholder="Height (cm)" onChange={handleChange} required className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-10 pr-2 focus:ring-2 focus:ring-emerald-400 outline-none transition-all" />
            </div>
          </div>

          <div className="pt-2">
            <label className="text-sm text-gray-300 block mb-2">Primary Goal</label>
            <div className="grid grid-cols-3 gap-3">
              {['Weight Loss', 'Maintain', 'Weight Gain'].map(g => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setFormData({...formData, goal: g})}
                  className={`py-2 rounded-xl text-sm font-medium transition-all ${formData.goal === g ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          
          <button type="submit" className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold py-3 rounded-xl shadow-lg shadow-emerald-500/30 transition-all active:scale-95 cursor-pointer">
            Create Account
          </button>
        </form>

        <p className="text-center mt-6 text-gray-300 text-sm">
          Already have an account? <Link to="/login" className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
