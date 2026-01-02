import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from '../pages/HomePage';
import Dashboard from '../pages/Dashboard';
import ContentFeed from '../pages/Feed';
import Login from '../pages/Login';
import Register from '../pages/Registration';
import ExploreCreators from '../pages/Creators';
import ContentUpload from '../pages/Upload';
import CreatorDetail from '../pages/DetailCreator';
import SubscriptionSuccess from '../pages/SubscriptionYes';
import SubscriptionCancel from '../pages/SubscriptionNo';
import VideoPlayerPage from '../pages/VideoPlayer';
import PricePlanSuccess from '../pages/PricePlanYes';
import ProtectedRoute from '../components/ProtectedRoute';

function AppRoutes() {
  return (
    <Router>
      <div className="min-h-screen text-white bg-[#F5F5F5]">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/creators" element={<ExploreCreators/>} />
            <Route path="/upload" element={<ContentUpload/>} />
            <Route path="/creator/:username" element={<CreatorDetail/>} />
            <Route path="/subscription/success" element={<SubscriptionSuccess/>} />
            <Route path="/subscription/cancel" element={<SubscriptionCancel/>} />
            <Route path="/video/:username/:contentId" element={<VideoPlayerPage/>} />
            <Route path="/plan/success" element={<PricePlanSuccess />} />
            <Route path="/dashboard" element={<ProtectedRoute allowedRole="creator"><Dashboard /></ProtectedRoute>}/>
            <Route path="/feed" element={<ProtectedRoute allowedRole="subscriber"><ContentFeed /></ProtectedRoute>} />
          </Routes>
      </div>
    </Router>
  );
}

export default AppRoutes;
