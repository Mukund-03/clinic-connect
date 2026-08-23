import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import { AuthLayout } from '../layouts/AuthLayout';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { PatientDashboard } from '../pages/patient/PatientDashboard';
import { DoctorDashboard } from '../pages/doctor/DoctorDashboard';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { ClinicsPage } from '../features/clinics/pages/ClinicsPage';
import { ClinicDetailsPage } from '../features/clinics/pages/ClinicDetailsPage';
import { AvailabilityPage } from '../features/availability/pages/AvailabilityPage';
import { DoctorListingPage } from '../features/doctors/pages/DoctorListingPage';
import { DoctorProfilePage } from '../features/doctors/pages/DoctorProfilePage';
import { BookAppointmentPage } from '../features/appointments/pages/BookAppointmentPage';
import { MyAppointmentsPage } from '../features/appointments/pages/MyAppointmentsPage';
import { AppointmentDetailsPage } from '../features/appointments/pages/AppointmentDetailsPage';
import { PageContainer, PageHeader, AppCard, EmptyState } from '../components/common';

export function AppRouter() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          </PublicRoute>
        }
      />

      {/* Protected App Routes */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/"
          element={<Navigate to="/patient/dashboard" replace />} // Default redirect fallback
        />
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/clinics"
          element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <ClinicsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/clinics/:clinicId"
          element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <ClinicDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/availability"
          element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <AvailabilityPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <MyAppointmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments/:appointmentId"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <AppointmentDetailsPage />
            </ProtectedRoute>
          }
        />
        {/* Placeholder paths to avoid router errors when clicking sidebar */}
        <Route path="/doctor/appointments" element={
          <ProtectedRoute allowedRoles={['DOCTOR']}>
            <PageContainer>
              <PageHeader title="Appointments" />
              <AppCard style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <EmptyState title="Appointments coming soon" description="This page is under construction." />
              </AppCard>
            </PageContainer>
          </ProtectedRoute>
        } />
        <Route
          path="/doctors"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <DoctorListingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctors/:doctorId"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <DoctorProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctors/:doctorId/book"
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <BookAppointmentPage />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={
          <PageContainer>
            <PageHeader title="Settings" />
            <AppCard style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmptyState title="Settings coming soon" description="This page is under construction." />
            </AppCard>
          </PageContainer>
        } />
        <Route path="/records" element={
          <PageContainer>
            <PageHeader title="Medical Records" />
            <AppCard style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmptyState title="Records coming soon" description="This page is under construction." />
            </AppCard>
          </PageContainer>
        } />
        <Route path="/prescriptions" element={
          <PageContainer>
            <PageHeader title="Prescriptions" />
            <AppCard style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmptyState title="Prescriptions coming soon" description="This page is under construction." />
            </AppCard>
          </PageContainer>
        } />
      </Route>
    </Routes>
  );
}
