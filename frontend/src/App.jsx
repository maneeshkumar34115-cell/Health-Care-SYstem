import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import BackendStatus from './components/BackendStatus';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DoctorCategories from './pages/DoctorCategories';
import DoctorListing from './pages/DoctorListing';
import AiChatAssistant from './pages/AiChatAssistant';
import Articles from './pages/Articles';
import Medicines from './pages/Medicines';
import Reminders from './pages/Reminders';
import Insights from './pages/Insights';
import Profile from './pages/Profile';
import Appointments from './pages/Appointments';
import Settings from './pages/Settings';
import LabTests from './pages/LabTests';

function App() {
  return (
    <>
    <BackendStatus />
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="find-doctors" element={<DoctorCategories />} />
              <Route path="doctors" element={<DoctorListing />} />
              <Route path="appointments" element={<Appointments />} />
              {/* Add more routes here, such as Chatbot, etc. */}
              <Route path="chat" element={<AiChatAssistant />} />
              <Route path="articles" element={<Articles />} />
              <Route path="medicines" element={<Medicines />} />
              <Route path="lab-tests" element={<LabTests />} />
              <Route path="reminders" element={<Reminders />} />
              <Route path="insights" element={<Insights />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  );
}

export default App;
