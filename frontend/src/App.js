import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import SkillGapHistory from './pages/SkillGapHistory';
import LearningPath from './pages/LearningPath';
import JobMarket from './pages/JobMarket';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute><Layout><Dashboard /></Layout></PrivateRoute>
          } />
          <Route path="/skills" element={
            <PrivateRoute><Layout><SkillGapAnalysis /></Layout></PrivateRoute>
          } />
          <Route path="/learning-path" element={
            <PrivateRoute><Layout><LearningPath /></Layout></PrivateRoute>
          } />
          <Route path="/job-market" element={
            <PrivateRoute><Layout><JobMarket /></Layout></PrivateRoute>
          } />
          <Route path="/history" element={
            <PrivateRoute><Layout><SkillGapHistory /></Layout></PrivateRoute>
          } />
          <Route path="/profile" element={
            <PrivateRoute><Layout><Profile /></Layout></PrivateRoute>
          } />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
