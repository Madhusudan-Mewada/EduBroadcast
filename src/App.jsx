import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './components/Layout/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import MyContent from './pages/MyContent';
import PrincipalDashboard from './pages/PrincipalDashboard';
import PendingContent from './pages/PendingContent';
import AllContent from './pages/AllContent';
import Upload from './pages/Upload';
import Live from './pages/Live';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Toaster position="bottom-right" />
          <Routes>
            <Route path="/login" element={<Login />} />
          <Route path="/live/:teacherId?" element={<Live />} />
          
          <Route element={<ProtectedRoute allowedRoles={['teacher', 'principal']} />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/login" replace />} />
              
              <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
                <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
                <Route path="/teacher/upload" element={<Upload />} />
                <Route path="/teacher/my-content" element={<MyContent />} />
                <Route path="/teacher" element={<Navigate to="/teacher/dashboard" replace />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['principal']} />}>
                <Route path="/principal/dashboard" element={<PrincipalDashboard />} />
                <Route path="/principal/pending" element={<PendingContent />} />
                <Route path="/principal/all-content" element={<AllContent />} />
                <Route path="/principal" element={<Navigate to="/principal/dashboard" replace />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
