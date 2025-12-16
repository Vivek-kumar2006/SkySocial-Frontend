import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import Home from './pages/Home';
import ChannelProfile from './pages/ChannelProfile';
import VideoDetail from './pages/VideoDetail';
// Protect routes that require login
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="text-center mt-20">Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes inside the Layout */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Home />} />
            {/* <Route path="history" element={<History />} /> */}
            <Route path="c/:username" element={<ChannelProfile />} /> 
            <Route path="watch/:videoId" element={<VideoDetail />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    // <div className="bg-red-500 text-white p-10 text-4xl font-bold text-center">
    //   IF YOU SEE RED, TAILWIND IS WORKING!
    // </div>
  );
}

export default App;