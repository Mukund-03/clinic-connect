import api from '../../../services/api';

/**
 * Fetch consultation types for a clinic
 * GET /api/v1/clinics/:clinicId/consultation-types
 */
export async function getConsultationTypes(clinicId) {
  const response = await api.get(`/clinics/${clinicId}/consultation-types`);
  return response.data;
}

/**
 * Create a consultation type for a clinic
 * POST /api/v1/clinics/:clinicId/consultation-types
 */
export async function createConsultationType({ clinicId, payload }) {
  const response = await api.post(`/clinics/${clinicId}/consultation-types`, payload);
  return response.data;
}

/**
 * Update a consultation type
 * PUT /api/v1/consultation-types/:consultationTypeId
 */
export async function updateConsultationType({ consultationTypeId, payload }) {
  const response = await api.put(`/consultation-types/${consultationTypeId}`, payload);
  return response.data;
}

/**
 * Delete a consultation type
 * DELETE /api/v1/consultation-types/:consultationTypeId
 */
export async function deleteConsultationType(consultationTypeId) {
  const response = await api.delete(`/consultation-types/${consultationTypeId}`);
  return response.data;
}
