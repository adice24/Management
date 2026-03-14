import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import InternList from './pages/InternList';
import AddIntern from './pages/AddIntern';
import EditIntern from './pages/EditIntern';
import Analytics from './pages/Analytics';
import NotFound from './pages/NotFound';

// Layout
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

const ProtectedRoute = ({ children }) => {
  const { token, checkAuth } = useAuthStore();
  
  useEffect(() => {
    if (token) checkAuth();
  }, [token, checkAuth]);

  if (!token) return <Navigate to="/login" />;
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/interns" element={<ProtectedRoute><InternList /></ProtectedRoute>} />
        <Route path="/interns/add" element={<ProtectedRoute><AddIntern /></ProtectedRoute>} />
        <Route path="/interns/edit/:id" element={<ProtectedRoute><EditIntern /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
