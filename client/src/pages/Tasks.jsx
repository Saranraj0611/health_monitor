import React, { useState, useEffect } from 'react';
import api from '../api';
import { ListTodo, CheckSquare, Square, Trash2, PlusCircle, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    const today = new Date().toISOString().split('T')[0];
    try {
      const res = await api.get(`/tasks/${today}`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setLoading(true);
    try {
      await api.post('/tasks/', { title: newTask });
      setNewTask("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      await api.put(`/tasks/${id}`, { completed: !currentStatus });
      setTasks(tasks.map(t => t._id === id ? { ...t, completed: !currentStatus } : t));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getRecommendations = async () => {
     const aiIdeas = [
       "Drink 200ml water right now", 
       "Take a 5-minute walk from desk", 
       "Do 10 deep breaths to lower cortisol",
       "Eat an apple instead of a snack"
     ];
     setNewTask(aiIdeas[Math.floor(Math.random() * aiIdeas.length)]);
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <div className="p-4 bg-gradient-to-tr from-indigo-500 to-blue-500 text-white rounded-2xl shadow-lg border-2 border-indigo-200 dark:border-indigo-800">
          <ListTodo size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Daily Tasks
          </h1>
          <p className="text-gray-500">Manage your daily habits and goals effectively.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
         {/* Top form */}
         <form onSubmit={handleAdd} className="flex gap-2 mb-8 relative z-10">
           <input 
             type="text" 
             value={newTask} 
             onChange={(e) => setNewTask(e.target.value)}
             placeholder="Add a new task (e.g. Exercise for 30 min)..."
             className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-gray-100 placeholder-gray-400"
           />
           <button type="button" onClick={getRecommendations} className="px-4 py-3 bg-purple-100 hover:bg-purple-200 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-xl transition-colors flex items-center justify-center cursor-pointer" title="AI Task Idea">
              <Sparkles size={20} />
           </button>
           <button type="submit" disabled={loading} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer">
              <PlusCircle size={18} /> <span className="hidden sm:inline">Add Task</span>
           </button>
         </form>

         {/* Progress Bar */}
         {tasks.length > 0 && (
           <div className="mb-8 pb-8 border-b border-gray-100 dark:border-gray-700 relative z-10">
              <div className="flex justify-between items-end mb-2">
                 <span className="font-semibold text-gray-700 dark:text-gray-200">Today's Progress</span>
                 <span className="text-sm text-indigo-500 font-bold">{completedCount} of {tasks.length} Completed</span>
              </div>
              <div className="h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full transition-all duration-500" 
                  style={{ width: `${(completedCount / tasks.length) * 100}%` }}
                ></div>
              </div>
           </div>
         )}

         {/* Task List */}
         <div className="space-y-3 relative z-10">
           {tasks.length === 0 ? (
             <div className="text-center py-12">
               <p className="text-gray-500">No tasks for today. Build a new habit!</p>
             </div>
           ) : (
             tasks.map(t => (
               <div key={t._id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${t.completed ? 'bg-indigo-50/50 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800' : 'bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-700'}`}>
                 <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => handleToggle(t._id, t.completed)}>
                   {t.completed ? (
                     <CheckSquare size={24} className="text-indigo-500" />
                   ) : (
                     <Square size={24} className="text-gray-400 hover:text-indigo-400 transition-colors" />
                   )}
                   <span className={`text-lg transition-all ${t.completed ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-200 font-medium'}`}>{t.title}</span>
                 </div>
                 <button onClick={() => handleDelete(t._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors cursor-pointer">
                   <Trash2 size={18} />
                 </button>
               </div>
             ))
           )}
         </div>
      </div>
    </div>
  );
};

export default Tasks;
