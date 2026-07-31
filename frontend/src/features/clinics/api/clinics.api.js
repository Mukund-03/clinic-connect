import api from '../../../services/api';

/**
 * Fetch doctor's clinics summary list
 * GET /api/v1/clinics/me
 */
export async function getDoctorClinics() {
  const response = await api.get('/clinics/me');
  return response.data;
}

/**
 * Fetch detailed clinic information by ID
 * GET /api/v1/clinics/:clinicId
 */
export async function getClinicById(clinicId) {
  const response = await api.get(`/clinics/${clinicId}`);
  return response.data;
}

/**
 * Create a new clinic
 * POST /api/v1/clinics
 */
export async function createClinic(payload) {
  const response = await api.post('/clinics', payload);
  return response.data;
}

/**
 * Update an existing clinic
 * PUT /api/v1/clinics/:clinicId
 */
export async function updateClinic(clinicId, payload) {
  const response = await api.put(`/clinics/${clinicId}`, payload);
  return response.data;
}

/**
 * Delete a clinic
 * DELETE /api/v1/clinics/:clinicId
 */
export async function deleteClinic(clinicId) {
  const response = await api.delete(`/clinics/${clinicId}`);
  return response.data;
}
