import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AppsMods from './pages/AppsMods';
import Class8Resources from './pages/Class8Resources';
import ProtectedRoute from './components/ProtectedRoute';
import { authService } from './utils/auth';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            authService.isAuthenticated() ? 
            <Navigate to="/dashboard" replace /> : 
            <Login />
          } 
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/apps-mods"
          element={
            <ProtectedRoute>
              <AppsMods />
            </ProtectedRoute>
          }
        />
        <Route
          path="/class-8"
          element={
            <ProtectedRoute>
              <Class8Resources />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
