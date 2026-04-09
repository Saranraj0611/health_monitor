import React, { useState, useEffect } from 'react';
import api from '../api';
import { Dumbbell, PlusCircle, Activity, PlayCircle } from 'lucide-react';
import { format } from 'date-fns';

const WorkoutTracker = () => {
  const [workouts, setWorkouts] = useState([]);
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState({ type: 'Cardio', duration: '', caloriesBurned: '' });
  const [loading, setLoading] = useState(false);

  const fetchWorkouts = async () => {
    try {
      const res = await api.get('/workouts/');
      setWorkouts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchVideos = async () => {
    try {
      const res = await api.get('/workouts/videos');
      setVideos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchWorkouts();
    fetchVideos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/workouts/', {
        ...form,
        duration: Number(form.duration),
        caloriesBurned: Number(form.caloriesBurned)
      });
      setForm({ type: 'Cardio', duration: '', caloriesBurned: '' });
      fetchWorkouts();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto">
       <div className="mb-8 flex items-center gap-4">
        <div className="p-4 bg-gradient-to-tr from-rose-500 to-orange-500 text-white rounded-2xl shadow-lg border-2 border-rose-200 dark:border-rose-800">
          <Dumbbell size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Workout & Videos
          </h1>
          <p className="text-gray-500">Record physical activities or follow along with daily internet videos.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
         <div className="md:col-span-1 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-fit">
           <h2 className="font-bold text-lg mb-6 flex items-center gap-2"><PlusCircle size={20} className="text-rose-500"/> Log Workout</h2>
           <form onSubmit={handleSubmit} className="space-y-4">
             <div>
               <label className="text-sm font-semibold text-gray-500 block mb-1">Type</label>
               <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 outline-none">
                 <option>Cardio</option>
                 <option>Strength Training</option>
                 <option>Yoga</option>
                 <option>Sports</option>
                 <option>Walking</option>
               </select>
             </div>
             <div>
               <label className="text-sm font-semibold text-gray-500 block mb-1">Duration (mins)</label>
               <input type="number" required value={form.duration} onChange={(e) => setForm({...form, duration: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 outline-none" />
             </div>
             <div>
               <label className="text-sm font-semibold text-gray-500 block mb-1">Calories Burned (kcal)</label>
               <input type="number" required value={form.caloriesBurned} onChange={(e) => setForm({...form, caloriesBurned: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 outline-none" />
             </div>
             <button type="submit" disabled={loading} className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-md transition-colors disabled:opacity-50 mt-2 cursor-pointer">
               Save Workout
             </button>
           </form>
         </div>

         <div className="md:col-span-2">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Activity size={20} className="text-gray-400"/> History</h2>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              {workouts.length === 0 ? (
                <div className="text-center py-10 bg-gray-50 dark:bg-gray-800/50 border border-dashed border-gray-200 dark:border-gray-700 rounded-2xl">
                  <p className="text-gray-500">No workouts logged yet. Start moving!</p>
                </div>
              ) : (
                workouts.map(w => (
                  <div key={w._id} className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-rose-50 dark:bg-rose-900/30 text-rose-500 rounded-xl">
                        <Dumbbell size={20} />
                      </div>
                      <div>
                        <p className="font-bold">{w.type}</p>
                         <p className="text-xs text-gray-500">{new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-rose-500 font-bold">{w.caloriesBurned} kcal</p>
                      <p className="text-sm text-gray-500">{w.duration} mins</p>
                    </div>
                  </div>
                ))
              )}
            </div>
         </div>
      </div>

      {/* Recommended Videos Series */}
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
          <PlayCircle size={24} className="text-rose-500" />
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Today's Recommended Videos
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {videos.map(v => (
              <div key={v.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm transition-transform hover:-translate-y-1">
                 <div className="relative aspect-video">
                    <iframe 
                       src={v.url} 
                       title={v.title}
                       className="absolute inset-0 w-full h-full"
                       allowFullScreen
                    ></iframe>
                 </div>
                 <div className="p-4">
                    <span className="text-xs font-bold bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 px-2 py-1 rounded-full">{v.category}</span>
                    <h3 className="font-semibold mt-3 text-gray-800 dark:text-gray-100 leading-tight">{v.title}</h3>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default WorkoutTracker;
