import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DietPlan from './pages/DietPlan';
import MealTracker from './pages/MealTracker';
import WorkoutTracker from './pages/WorkoutTracker';
import Profile from './pages/Profile';
import Tasks from './pages/Tasks';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {user && <Navbar />}
      <div className={user ? 'pt-20 px-4 md:px-8 max-w-7xl mx-auto' : ''}>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          
          {/* Protected Routes */}
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/diet-plan" element={user ? <DietPlan /> : <Navigate to="/login" />} />
          <Route path="/meals" element={user ? <MealTracker /> : <Navigate to="/login" />} />
          <Route path="/workouts" element={user ? <WorkoutTracker /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/tasks" element={user ? <Tasks /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
