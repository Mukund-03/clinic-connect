import { useAuth } from '../../features/auth/context/AuthContext';
import PatientProfilePage from '../patient/PatientProfilePage';
import DoctorProfilePage from '../doctor/DoctorProfilePage';

export function ProfilePage() {
  const { user } = useAuth();

  if (user?.role === 'DOCTOR') {
    return <DoctorProfilePage />;
  }

  return <PatientProfilePage />;
}

export default ProfilePage;
