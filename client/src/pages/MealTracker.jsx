import React, { useState, useEffect } from 'react';
import api from '../api';
import { Camera, Image as ImageIcon, Send, Scan, CheckCircle2, List, PlusCircle, Trash2, Clock, Info } from 'lucide-react';
import { format } from 'date-fns';

const MealTracker = () => {
  const [image, setImage] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const [foodDb, setFoodDb] = useState([]);
  const [dbLoading, setDbLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [todayMeals, setTodayMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null); // For detail pop-up
  const [mealType, setMealType] = useState('snack'); // Default meal type

  const fetchDb = async () => {
     setDbLoading(true);
     try {
       const res = await api.get('/meals/database');
       setFoodDb(res.data);
     } catch (err) {}
     setDbLoading(false);
  };

  const fetchToday = async () => {
     const today = new Date().toISOString().split('T')[0];
     try {
       const res = await api.get(`/meals/${today}`);
       setTodayMeals(res.data);
     } catch (err) {}
  };

  useEffect(() => {
    fetchDb();
    fetchToday();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(url);
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await api.post('/ai/recognize', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult({ type: 'vision', data: res.data.detectedFood });
    } catch (err) { }
    setLoading(false);
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/ai/analyze-text', { text: textInput });
      setResult({ type: 'text', data: res.data });
      setTextInput('');
    } catch (err) {}
    setLoading(false);
  };

  const saveMeal = async (foodItem = null) => {
    let foodItems = [];
    if (foodItem) {
       foodItems = [foodItem];
    } else if (result?.type === 'vision') {
      foodItems = [result.data];
    } else if (result?.type === 'text') {
      foodItems = [{ name: result.data.interpreted_text, calories: result.data.totalCalories }];
    }

    try {
      await api.post('/meals/', {
        mealType: mealType,
        foodItems: foodItems
      });
      setResult(null);
      setImage(null);
      fetchToday(); // refresh history
    } catch (err) {}
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/meals/${id}`);
      fetchToday();
      if (selectedMeal?._id === id) setSelectedMeal(null);
    } catch (err) {}
  };

  const filteredDb = foodDb.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-6xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
          Track Your Meal
        </h1>
        <p className="text-gray-500 mt-2">Log via our 50+ item registry, or use AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* Food Database Reference */}
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-[600px] flex flex-col">
           <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
             <List size={20} className="text-emerald-500" /> Registry Search
           </h2>
           <input 
             type="text" 
             placeholder="Search Rice, Pizza, Chicken..." 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
           />
           <div className="overflow-y-auto flex-1 pr-2 space-y-3">
             {dbLoading ? <p className="text-sm text-gray-500">Loading foods...</p> : (
               filteredDb.map(f => (
                 <div key={f.id} className="flex flex-col bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                       <span className="font-bold text-sm">{f.name}</span>
                       <span className="text-[10px] uppercase font-bold bg-emerald-100 text-emerald-600 px-2 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">{f.calories} kcal</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-semibold text-gray-400 mb-2 uppercase">
                       <span>P: {f.protein}g</span>
                       <span>C: {f.carbs}g</span>
                       <span>F: {f.fats}g</span>
                    </div>
                    <button onClick={() => saveMeal(f)} className="flex items-center justify-center gap-1 w-full bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/10 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer">
                      <PlusCircle size={14}/> Log This
                    </button>
                 </div>
               ))
             )}
           </div>
        </div>

        {/* AI Tracking & History */}
        <div className="lg:col-span-2 flex flex-col gap-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Image Box */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative">
                 <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                   <Camera size={20} className="text-blue-500" /> Photo AI
                 </h2>
                 <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl h-40 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer overflow-hidden group">
                    <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={handleImageUpload} />
                    {image ? <img src={image} className="absolute inset-0 w-full h-full object-cover" /> : (
                       <div className="flex flex-col items-center pointer-events-none">
                         <ImageIcon size={24} className="text-blue-500 mb-2 group-hover:scale-110 transition-transform"/>
                         <p className="font-semibold text-gray-500 text-sm">Upload picture</p>
                       </div>
                    )}
                 </div>
              </div>

              {/* Text Box */}
               <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                 <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                   <Scan size={20} className="text-purple-500" /> Text AI
                 </h2>
                 <form onSubmit={handleTextSubmit} className="flex-1 flex flex-col h-full justify-between">
                   <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="'I ate 2 apples...'" className="w-full flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 resize-none text-sm outline-none focus:ring-1 focus:ring-purple-500" />
                   <button type="submit" disabled={loading || !textInput.trim()} className="mt-3 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl flex justify-center items-center gap-2"><Send size={14}/> Analyze</button>
                 </form>
               </div>
           </div>

           {/* Results Pane */}
           {result && (
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-md border-l-4 border-l-emerald-500 border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in zoom-in-95">
                 <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Scan Complete</h3>
                    {result.type === 'vision' ? (
                       <p className="text-2xl font-bold">{result.data.name} <span className="text-lg font-normal text-emerald-500">{result.data.calories} kcal</span></p>
                    ) : (
                       <p className="text-xl font-bold text-gray-800 dark:text-gray-200">Total: <span className="text-emerald-500">{result.data.totalCalories} kcal</span></p>
                    )}
                 </div>
                 <div className="flex flex-col gap-2">
                   <select value={mealType} onChange={(e) => setMealType(e.target.value)} className="px-3 py-1 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm">
                     <option value="breakfast">Breakfast</option>
                     <option value="lunch">Lunch</option>
                     <option value="dinner">Dinner</option>
                     <option value="snack">Snack</option>
                   </select>
                   <button onClick={() => saveMeal()} className="px-6 py-2.5 bg-emerald-500 text-white font-bold rounded-xl whitespace-nowrap">Log Analysis</button>
                 </div>
              </div>
           )}

           {/* History Log Pane */}
           <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 flex-1 shadow-sm border border-gray-100 dark:border-gray-700">
             <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
               <Clock size={20} className="text-gray-400" /> Today's Logged History
             </h2>
             {todayMeals.length === 0 ? <p className="text-gray-500 text-sm">Nothing logged today yet.</p> : (
                <div className="space-y-3">
                   {todayMeals.map(m => (
                      <div key={m._id} className="relative group p-4 border border-gray-100 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-900 transition-all hover:border-gray-300 dark:hover:border-gray-600">
                         <div className="flex justify-between items-start">
                            <div className="cursor-pointer" onClick={() => setSelectedMeal(selectedMeal?._id === m._id ? null : m)}>
                               <p className="font-bold">{m.foodItems.length > 1 ? `Multi-item Meal (${m.foodItems.length})` : m.foodItems[0]?.name || "Unknown Food"}</p>
                               <span className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Info size={12}/> Click to view details</span>
                            </div>
                            <div className="flex items-center gap-3">
                               <span className="font-bold text-emerald-500">{m.totalCalories} kcal</span>
                               <button onClick={() => handleDelete(m._id)} className="p-2 bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg text-gray-400 hover:text-red-500 transition-colors opacity-100 md:opacity-0 group-hover:opacity-100">
                                 <Trash2 size={16} />
                               </button>
                            </div>
                         </div>

                         {/* Dropdown Details View */}
                         {selectedMeal?._id === m._id && (
                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 animate-in slide-in-from-top-2">
                               <h4 className="text-xs font-bold uppercase text-gray-500 mb-2">Item Breakdown</h4>
                               <div className="space-y-2">
                                  {m.foodItems.map((fi, idx) => (
                                     <div key={idx} className="flex justify-between items-center text-sm bg-white dark:bg-gray-800 px-3 py-2 rounded-lg">
                                        <span>{fi.name}</span>
                                        <div className="flex gap-4">
                                           <span className="text-gray-500">{(fi.protein || 0)}g P</span>
                                           <span className="font-bold">{fi.calories || 0} cal</span>
                                        </div>
                                     </div>
                                  ))}
                               </div>
                            </div>
                         )}
                      </div>
                   ))}
                </div>
             )}
           </div>

        </div>
      </div>
    </div>
  );
};

export default MealTracker;
