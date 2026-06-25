import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserRole from './pages/auth/user-role';
import AdminLogin from './pages/auth/adminlogin';
import UserLogin from './pages/auth/userlogin';
import UserSignup from './pages/auth/usersignup';
import AdminDashboard from './pages/admin/admin-dashboard';
import AdminCreateEvent from './pages/admin/admin-create-event';
import AdminManageEvents from './pages/admin/admin-manage-events';
import AdminSettings from './pages/admin/admin-settings';
import AdminEventDetails from './pages/admin/admin-event-details';
import AdminEditEvent from './pages/admin/admin-edit-event';
import AdminRegistrationStatus from './pages/admin/admin-registration-status';
import AdminUserProfileView from './pages/admin/admin-user-profile-view';
import AdminNotification from './pages/admin/admin-notification';
import UserDashboard from './pages/users/user-dashboard';
import UserEventDetails from './pages/users/user-event-details';
import UserEventView from './pages/users/user-event-view';
import UserEnrolledEvents from './pages/users/user-enrolled-events';
import UserProfile from './pages/users/user-profile';
import UserSettings from './pages/users/user-settings';
import UserFreeRegistration from './pages/users/user-free-register';
import UserPaidRegistration from './pages/users/user-paid-register';
import UserChangePassword from './pages/users/user-change-password';
import UserEditProfile from './pages/users/user-edit-profile';
import UserNotification from './pages/users/user-notification';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserRole />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-create-event" element={<AdminCreateEvent />} />
        <Route path="/admin-manage-events" element={<AdminManageEvents />} />
        <Route path="/admin-settings" element={<AdminSettings />} />
        <Route path="/admin/event-details/:id" element={<AdminEventDetails />} />
        <Route path="/admin/edit-event/:id" element={<AdminEditEvent />} />
        <Route path="/admin/registration-status/:id" element={<AdminRegistrationStatus />} />
        <Route path="/admin/user-profile/:email" element={<AdminUserProfileView />} />
        <Route path="/admin-notification" element={<AdminNotification />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-signup" element={<UserSignup />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/user-event-details" element={<UserEventDetails />} />
        <Route path="/user/event-view/:id" element={<UserEventView />} />
        <Route path="/user-enrolled-events" element={<UserEnrolledEvents />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/user-settings" element={<UserSettings />} />
        <Route path="/user-free-register/:id" element={<UserFreeRegistration />} />
        <Route path="/user-paid-register/:id" element={<UserPaidRegistration />} />
        <Route name="ChangePassword" path="/user-change-password" element={<UserChangePassword />} />
        <Route path="/user-edit-profile" element={<UserEditProfile />} />
        <Route path="/user-notification" element={<UserNotification />} />
      </Routes>
    </Router>
  );
}

export default App;
