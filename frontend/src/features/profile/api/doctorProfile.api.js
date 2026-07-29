import api from '../../../services/api';

/**
 * Fetch current doctor profile
 * GET /api/v1/doctors/me
 */
export async function getDoctorProfile() {
  const response = await api.get('/doctors/me');
  return response.data;
}

/**
 * Update current doctor profile
 * PUT /api/v1/doctors/me
 */
export async function updateDoctorProfile(payload) {
  const response = await api.put('/doctors/me', payload);
  return response.data;
}
