import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Car from './pages/Car';
import ServicesPage from './pages/Services';
import ServiceRecord from './pages/ServiceRecord';
import Payment from './pages/Payment';
import Reports from './pages/Reports';

// 1. Layout Component
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 pt-20">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 lg:p-12">
        {children}
      </main>
    </div>
  );
}

// 2. ProtectedRoute Component (Iyi yisigaze hano gusa)
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

// 3. App Component
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Car /></Layout>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
      
      <Route path="/service-records" element={<Layout><ServiceRecord /></Layout>} />
      
      <Route path="/payments" element={<Layout><Payment /></Layout>} />
      
      <Route path="/reports" element={<Layout><Reports /></Layout>} />
    </Routes>
  );
}

export default App;

// HANO HASI HARI HARI INDYI FUNCTION "ProtectedRoute", NASIBYE IYIYA KUBERA KO YARI ISUBIYEMO.