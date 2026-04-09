import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { Award, UserCircle, Target, TrendingUp, Save } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [levelData, setLevelData] = useState(null);
  const [formData, setFormData] = useState({
    age: user?.age || '',
    weight: user?.weight || '',
    height: user?.height || '',
    goal: user?.goal || 'Maintain'
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetchLevel = async () => {
      try {
        const res = await api.get('/user/level');
        setLevelData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLevel();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/user/profile', formData);
      setMsg(res.data.message);
      setTimeout(() => setMsg(''), 3000);
      // Let AuthContext's logic or a manual re-fetch handle updating context if desired
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <div className="p-4 bg-gradient-to-tr from-purple-500 to-indigo-500 text-white rounded-2xl shadow-lg border-2 border-indigo-200 dark:border-indigo-800">
          <UserCircle size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            {user?.name}'s Profile
          </h1>
          <p className="text-gray-500">Manage your body metrics and view your NutriAI Level</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Level Display */}
        <div className="md:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl -ml-16 -mt-16 group-hover:scale-150 transition-transform"></div>
            
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-lg font-bold">Fitness Level</h2>
               <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-500 px-3 py-1 rounded-full text-sm font-bold">
                 <Award size={16} /> Level {levelData ? levelData.level : 1}
               </div>
            </div>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-yellow-100 dark:border-yellow-900 bg-gradient-to-br from-yellow-300 to-amber-500 shadow-xl shadow-yellow-500/30 mb-4">
                <span className="text-3xl font-black text-white">{levelData ? levelData.level : 1}</span>
              </div>
              <p className="text-sm text-gray-500 font-medium">NutriAI Enthusiast</p>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span className="text-gray-500">XP Progress</span>
                <span className="text-amber-500">{levelData ? levelData.xp_progress : 0} / {levelData ? levelData.xp_next_level : 500} XP</span>
              </div>
              <div className="h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" 
                  style={{ width: `${levelData ? (levelData.xp_progress / levelData.xp_next_level) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-400 mt-3 text-center">Log more meals and workouts to level up!</p>
            </div>
          </div>
        </div>

        {/* Update Profile Form */}
        <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
           <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
             <Target size={20} className="text-indigo-500" /> Update Metrics
           </h2>
           
           {msg && <div className="mb-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl border border-emerald-100 dark:border-emerald-800">{msg}</div>}

           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 block mb-2">Age</label>
                  <input type="number" value={formData.age} onChange={(e) => setFormData({...formData, age: Number(e.target.value)})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 block mb-2">Weight (kg)</label>
                  <input type="number" value={formData.weight} onChange={(e) => setFormData({...formData, weight: Number(e.target.value)})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 block mb-2">Height (cm)</label>
                  <input type="number" value={formData.height} onChange={(e) => setFormData({...formData, height: Number(e.target.value)})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 block mb-2">Goal</label>
                  <select value={formData.goal} onChange={(e) => setFormData({...formData, goal: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Weight Loss</option>
                    <option>Maintain</option>
                    <option>Weight Gain</option>
                  </select>
                </div>
              </div>
              
              <button type="submit" className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl transition-all shadow-md active:scale-95 cursor-pointer">
                <Save size={18} /> Update Profile
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
