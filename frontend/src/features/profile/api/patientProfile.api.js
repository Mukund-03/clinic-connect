import api from '../../../services/api';

/**
 * Fetch current patient profile
 * GET /api/v1/patients/me
 */
export async function getPatientProfile() {
  const response = await api.get('/patients/me');
  return response.data;
}

/**
 * Update current patient profile
 * PUT /api/v1/patients/me
 */
export async function updatePatientProfile(payload) {
  const response = await api.put('/patients/me', payload);
  return response.data;
}
