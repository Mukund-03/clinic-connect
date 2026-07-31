import api from '../../../services/api';

/**
 * Search doctors with optional query params (query, specialization)
 * GET /api/v1/doctors
 * Accepts optional AbortSignal for canceling in-flight requests
 */
export async function searchDoctors(params = {}, signal) {
  const response = await api.get('/doctors', { params, signal });
  return response.data;
}

/**
 * Fetch doctor's public profile by ID
 * GET /api/v1/doctors/:doctorId
 */
export async function getPublicDoctorProfile(doctorId) {
  const response = await api.get(`/doctors/${doctorId}`);
  return response.data;
}

/**
 * Fetch all available specializations
 * GET /api/v1/specializations
 */
export async function getSpecializations() {
  const response = await api.get('/specializations');
  return response.data;
}
