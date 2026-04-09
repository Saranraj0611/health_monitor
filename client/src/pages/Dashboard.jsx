import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, Tooltip } from 'recharts';
import { Droplet, TrendingUp, ChevronRight, CheckSquare, Star, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [meals, setMeals] = useState([]);
  const [consumed, setConsumed] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [healthStatus, setHealthStatus] = useState(null);
  const [groupedMeals, setGroupedMeals] = useState({});

  useEffect(() => {
    const fetchDashboardData = async () => {
      const today = new Date().toISOString().split('T')[0];
      try {
        // Fetch meals
        const mealRes = await api.get(`/meals/${today}`);
        setMeals(mealRes.data);
        const total = mealRes.data.reduce((acc, meal) => acc + meal.totalCalories, 0);
        setConsumed(total);

        // Group meals by type
        const groups = {};
        mealRes.data.forEach(meal => {
          const type = meal.mealType || 'snack';
          if (!groups[type]) groups[type] = [];
          groups[type].push(meal);
        });
        setGroupedMeals(groups);

        // Fetch tasks
        const taskRes = await api.get(`/tasks/${today}`);
        setTasks(taskRes.data);

        // Fetch stamina/health status
        const statusRes = await api.get(`/user/status`);
        setHealthStatus(statusRes.data);

      } catch (err) {
        console.error(err);
      }
    };
    fetchDashboardData();
  }, []);

  const target = user.daily_calorie_target;
  const remaining = Math.max(0, target - consumed);
  const caloriePercent = Math.min(100, (consumed / target) * 100);
  
  const waterTarget = 8;
  const waterConsumed = healthStatus?.water || 0;
  const waterPercent = Math.min(100, (waterConsumed / waterTarget) * 100);

  const toggleTask = async (id, currentVal) => {
    try {
       await api.put(`/tasks/${id}`, { completed: !currentVal });
       setTasks(tasks.map(t => t._id === id ? { ...t, completed: !currentVal } : t));
    } catch(err) {}
  };

  const logWater = async () => {
    const currentWater = healthStatus?.water || 0;
    try {
       await api.post('/progress/', { waterIntake: currentWater + 1 });
       setHealthStatus({...healthStatus, water: currentWater + 1});
    } catch(err) {}
  };

  const getStatusColor = (status) => {
    if (status === 'Good') return 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30';
    if (status === 'Medium') return 'text-amber-500 bg-amber-100 dark:bg-amber-900/30';
    return 'text-rose-500 bg-rose-100 dark:bg-rose-900/30';
  };

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Overview
          </h1>
          <p className="text-gray-500 mt-1">Here is your daily summary</p>
        </div>

        {/* Stamina Badge */}
        {healthStatus && (
           <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-sm ${getStatusColor(healthStatus.status)}`}>
              <Activity size={18} />
              Health Status: {healthStatus.status}
           </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Calories Card */}
        <div className="col-span-1 md:col-span-2 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
          
          <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-semibold relative z-10">Calories & Progress</h2>
             <Link to="/meals" className="flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 relative z-10">
                Log meal <ChevronRight size={16} />
             </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
            <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-gray-100 dark:text-gray-700" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" strokeDasharray={`${caloriePercent * 2.827} 282.7`} strokeLinecap="round" className="text-emerald-500 drop-shadow-md transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute text-center">
                <div className="text-3xl font-bold text-gray-800 dark:text-white">{remaining}</div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Remaining</div>
              </div>
            </div>
            
            <div className="flex-1 w-full flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-2xl">
                  <p className="text-gray-500 text-sm mb-1">Target</p>
                  <p className="text-xl font-bold">{target}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-2xl">
                  <p className="text-gray-500 text-sm mb-1">Consumed</p>
                  <p className="text-xl font-bold">{consumed}</p>
                </div>
              </div>

              {/* Linear Dual Progress Bar for water/cals overlay visual */}
              <div className="mt-2">
                 <p className="text-xs font-bold text-gray-500 mb-2 uppercase flex justify-between"><span>Daily Fulfillment</span> <span>{Math.round((caloriePercent + waterPercent)/2)}%</span></p>
                 <div className="h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500" style={{width: `${caloriePercent/2}%`}}></div>
                    <div className="h-full bg-cyan-400" style={{width: `${waterPercent/2}%`}}></div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Water Intake Quick Card */}
        <div className="col-span-1 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-cyan-100 dark:bg-cyan-900/40 text-cyan-500 rounded-xl">
                    <Droplet size={20} />
                  </div>
                  <h2 className="text-lg font-semibold">Water Intake</h2>
                </div>
               <span className="font-bold text-cyan-500">{waterConsumed} / {waterTarget} LG</span>
             </div>
             
             <div className="flex gap-1.5 flex-wrap mt-4 items-end h-24">
               {[...Array(waterTarget).keys()].map(i => (
                 <div key={i} className={`flex-1 rounded-t-sm transition-all duration-500 ${i < waterConsumed ? 'bg-cyan-400 h-full opacity-90' : 'bg-gray-100 dark:bg-gray-700 h-1/3'}`}></div>
               ))}
             </div>
          </div>
          
          <button onClick={logWater} className="w-full py-2.5 mt-6 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400 font-semibold rounded-xl transition-colors cursor-pointer text-sm">
            Log Quick Glass
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Real Backend Tasks */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
           <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-500 rounded-xl">
                  <CheckSquare size={20} />
                </div>
                <h2 className="text-lg font-semibold">Daily Tasks</h2>
              </div>
              <Link to="/tasks" className="text-xs font-semibold text-indigo-500 hover:text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1.5 rounded-lg">Manage</Link>
          </div>
          <div className="space-y-3">
             {tasks.length === 0 ? <p className="text-sm text-gray-500 italic">No tasks created. Head to Manage to add some!</p> : tasks.slice(0, 5).map(t => (
                <div key={t._id} onClick={() => toggleTask(t._id, t.completed)} className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border ${t.completed ? 'bg-indigo-50/50 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800 opacity-60' : 'bg-gray-50 dark:bg-gray-900 hover:bg-indigo-50/30 border-gray-100 dark:border-gray-700'}`}>
                   <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${t.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300 dark:border-gray-600'}`}>
                     {t.completed && <CheckSquare size={14} className="text-white" />}
                   </div>
                   <span className={`font-medium text-sm ${t.completed ? 'line-through text-gray-400' : ''}`}>{t.title}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Recommended Foods (Calculated based on stamina) */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
           <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/40 text-amber-500 rounded-xl">
                  <Star size={20} />
                </div>
                <h2 className="text-lg font-semibold">Recommended Choices</h2>
              </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">{remaining > 500 ? "You have plenty of calories left. Treat yourself to a solid meal:" : "Calorie budget is tight today! Opt for lighter, high-protein picks:"}</p>
          <div className="space-y-3">
             {remaining > 500 ? (
               <>
                 <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <span className="font-semibold text-sm">Grilled Chicken with Rice</span>
                    <span className="text-xs font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-600 px-2 py-1 rounded-full">370 kcal</span>
                 </div>
                 <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <span className="font-semibold text-sm">Masala Dosa & Sambar</span>
                    <span className="text-xs font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-600 px-2 py-1 rounded-full">250 kcal</span>
                 </div>
               </>
             ) : (
               <>
                 <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <span className="font-semibold text-sm">Egg White Salad</span>
                    <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 px-2 py-1 rounded-full">150 kcal</span>
                 </div>
                 <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <span className="font-semibold text-sm">Bowl of Mixed Fruits</span>
                    <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 px-2 py-1 rounded-full">120 kcal</span>
                 </div>
               </>
             )}
             <Link to="/meals" className="block w-full text-center py-2.5 mt-2 bg-amber-50 dark:bg-amber-900/20 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors rounded-xl">Open Food Registry</Link>
          </div>
        </div>

      </div>

      {/* Daily Meal Updates Section */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-xl font-semibold mb-6">Daily Meal Updates</h2>
        {Object.keys(groupedMeals).length === 0 ? (
          <p className="text-gray-500">No meals logged today.</p>
        ) : (
          <div className="space-y-6">
            {['breakfast', 'lunch', 'dinner'].map(time => {
              const meals = groupedMeals[time] || [];
              if (meals.length === 0) return null;
              const totalCals = meals.reduce((acc, m) => acc + m.totalCalories, 0);
              return (
                <div key={time} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                  <h3 className="text-lg font-bold capitalize mb-3">
                    {time === 'breakfast' ? 'Morning' : time === 'lunch' ? 'Afternoon' : 'Evening'} Meals
                  </h3>
                  <div className="space-y-2">
                    {meals.map(m => (
                      <div key={m._id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold">Meal</span>
                          <span className="text-emerald-500 font-bold">{m.totalCalories} kcal</span>
                        </div>
                        <div className="space-y-1">
                          {m.foodItems.map((fi, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>{fi.name}</span>
                              <span>{fi.calories} kcal</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 text-right">
                    <span className="text-sm font-bold">Total: {totalCals} kcal</span>
                  </div>
                </div>
              );
            })}
            {groupedMeals.snack && groupedMeals.snack.length > 0 && (
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h3 className="text-lg font-bold mb-3">Snacks</h3>
                <div className="space-y-2">
                  {groupedMeals.snack.map(m => (
                    <div key={m._id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">Snack</span>
                        <span className="text-emerald-500 font-bold">{m.totalCalories} kcal</span>
                      </div>
                      <div className="space-y-1">
                        {m.foodItems.map((fi, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>{fi.name}</span>
                            <span>{fi.calories} kcal</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-right">
                  <span className="text-sm font-bold">
                    Total: {groupedMeals.snack.reduce((acc, m) => acc + m.totalCalories, 0)} kcal
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
