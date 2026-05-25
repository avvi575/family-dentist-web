import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { PageLoader } from './components/ui/LoadingSpinner'

import LandingPage from './pages/Landing/LandingPage'
import LoginPage from './pages/Auth/LoginPage'
import RegisterPage from './pages/Auth/RegisterPage'

import PatientDashboard from './pages/Patient/PatientDashboard'
import AssessmentPage from './pages/Patient/AssessmentPage'
import AppointmentsPage from './pages/Patient/AppointmentsPage'
import PrescriptionsPage from './pages/Patient/PrescriptionsPage'
import ChatPage from './pages/Patient/ChatPage'
import EducationPage from './pages/Patient/EducationPage'

import DoctorDashboard from './pages/Doctor/DoctorDashboard'
import DoctorAppointmentsPage from './pages/Doctor/DoctorAppointmentsPage'
import PrescriptionFormPage from './pages/Doctor/PrescriptionFormPage'
import DoctorCommunityPage from './pages/Doctor/DoctorCommunityPage'

import DentalAssessmentPage from './pages/Assessment/DentalAssessmentPage'
import AdminDashboard from './pages/Admin/AdminDashboard'
import AdminPatientsPage from './pages/Admin/AdminPatientsPage'
import AdminDoctorsPage from './pages/Admin/AdminDoctorsPage'
import AdminCampaignsPage from './pages/Admin/AdminCampaignsPage'
import AdminLeadsPage from './pages/Admin/AdminLeadsPage'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <PageLoader />
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/assessment" element={<DentalAssessmentPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Patient routes */}
      <Route path="/patient" element={<ProtectedRoute roles={['patient']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/assessment" element={<ProtectedRoute roles={['patient']}><AssessmentPage /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute roles={['patient']}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/patient/prescriptions" element={<ProtectedRoute roles={['patient']}><PrescriptionsPage /></ProtectedRoute>} />
      <Route path="/patient/chat" element={<ProtectedRoute roles={['patient']}><ChatPage /></ProtectedRoute>} />
      <Route path="/patient/education" element={<ProtectedRoute roles={['patient']}><EducationPage /></ProtectedRoute>} />

      {/* Doctor routes */}
      <Route path="/doctor" element={<ProtectedRoute roles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute roles={['doctor']}><DoctorAppointmentsPage /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions" element={<ProtectedRoute roles={['doctor']}><PrescriptionFormPage /></ProtectedRoute>} />
      <Route path="/doctor/community" element={<ProtectedRoute roles={['doctor']}><DoctorCommunityPage /></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/patients" element={<ProtectedRoute roles={['admin']}><AdminPatientsPage /></ProtectedRoute>} />
      <Route path="/admin/doctors" element={<ProtectedRoute roles={['admin']}><AdminDoctorsPage /></ProtectedRoute>} />
      <Route path="/admin/campaigns" element={<ProtectedRoute roles={['admin']}><AdminCampaignsPage /></ProtectedRoute>} />
      <Route path="/admin/leads" element={<ProtectedRoute roles={['admin']}><AdminLeadsPage /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
