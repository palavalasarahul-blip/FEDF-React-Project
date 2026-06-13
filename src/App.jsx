import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import './App.css';

// Components
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NotificationCenter from './components/NotificationCenter';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RoomManagement from './pages/RoomManagement';
import TeacherManagement from './pages/TeacherManagement';
import SubjectManagement from './pages/SubjectManagement';
import TeacherAvailability from './pages/TeacherAvailability';
import TimetableBuilder from './pages/TimetableBuilder';
import StudentDashboard from './pages/StudentDashboard';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import ProfilePage from './pages/ProfilePage';

/**
 * ProtectedRoute Component
 * Ensures only authenticated users can access protected pages
 */
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('user');
  const token = localStorage.getItem('token');

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

/**
 * Main App Component
 * Sets up routing and layout for the Timetable Management System
 */
function App() {
  return (
    <NotificationProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected App Layout */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="app-container">
                  <Sidebar />
                  <div className="content-wrapper">
                    <nav className="navbar">
                      <h2 className="navbar-title">📊 Timetable Management System</h2>
                      <div className="navbar-actions">
                        <NotificationCenter />
                        <button
                          className="nav-btn logout"
                          onClick={() => {
                            localStorage.removeItem('user');
                            localStorage.removeItem('token');
                            window.location.href = '/login';
                          }}
                        >
                          🚪 Logout
                        </button>
                      </div>
                    </nav>
                    <div className="page-content">
                      <Routes>
                        {/* Admin Dashboard */}
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="profile" element={<ProfilePage />} />

                        {/* Management Pages */}
                        <Route path="room-management" element={<RoomManagement />} />
                        <Route path="teacher-management" element={<TeacherManagement />} />
                        <Route path="subject-management" element={<SubjectManagement />} />
                        <Route path="teacher-availability" element={<TeacherAvailability />} />

                        {/* Scheduling */}
                        <Route path="timetable-builder" element={<TimetableBuilder />} />

                        {/* Student Interface */}
                        <Route path="student-dashboard" element={<StudentDashboard />} />

                        {/* Reporting & Notifications */}
                        <Route path="reports" element={<Reports />} />
                        <Route path="notifications" element={<Notifications />} />

                        <Route path="" element={<Navigate to="/dashboard" replace />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                      </Routes>
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
