import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import LearningPath from './pages/LearningPath';
import JobMarket from './pages/JobMarket';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/skills" element={<PrivateRoute><SkillGapAnalysis /></PrivateRoute>} />
          <Route path="/learning-path" element={<PrivateRoute><LearningPath /></PrivateRoute>} />
          <Route path="/job-market" element={<PrivateRoute><JobMarket /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
