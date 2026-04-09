import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, Apple, LayoutDashboard, LogOut, Camera, Dumbbell, User, ListTodo, Moon, Sun, Bell } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );
  
  // Notification Simulation
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    // Simulated Recurring Notifications logic
    const interval = setInterval(() => {
      const messages = ["Time to drink a glass of water! 💧", "Don't forget to log your lunch! 🥗", "Have you crushed your daily tasks? ✅"];
      setNotificationMsg(messages[Math.floor(Math.random() * messages.length)]);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 180000); // Pops up every 3 mins for demo instead of hours
    return () => clearInterval(interval);
  }, []);

  const links = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Tasks', path: '/tasks', icon: <ListTodo size={20} /> },
    { name: 'Diet Plan', path: '/diet-plan', icon: <Apple size={20} /> },
    { name: 'Meals', path: '/meals', icon: <Camera size={20} /> },
    { name: 'Workouts', path: '/workouts', icon: <Dumbbell size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center">
              <Flame size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600 hidden md:block">
              NutriAI
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`flex items-center gap-1.5 text-sm font-medium transition-all ${
                  location.pathname === link.path 
                  ? 'text-emerald-500 drop-shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 rounded-full transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden md:flex text-sm text-gray-500">
              <span className="font-semibold text-gray-700 dark:text-gray-200 ml-1">{user?.name}</span>
            </div>
            <button 
              onClick={logout}
              className="p-2 text-gray-500 hover:text-red-500 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Global Notification Toast */}
      {showNotification && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-right-4 duration-300">
           <div className="bg-white dark:bg-gray-800 border-l-4 border-indigo-500 shadow-2xl rounded-r-xl p-4 pr-6 flex items-start gap-3 w-80">
             <div className="text-indigo-500 mt-0.5 animate-bounce"><Bell size={20} /></div>
             <div>
               <p className="font-bold text-gray-900 dark:text-gray-100 text-sm">Gentle Reminder</p>
               <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-snug">{notificationMsg}</p>
             </div>
           </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
