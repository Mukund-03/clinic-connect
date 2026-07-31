import api from '../../../services/api';

// --- Availability Rules ---

export async function getAvailabilityRules(clinicId) {
  const response = await api.get(`/clinics/${clinicId}/availability-rules`);
  return response.data;
}

export async function createAvailabilityRule(clinicId, payload) {
  const response = await api.post(`/clinics/${clinicId}/availability-rules`, payload);
  return response.data;
}

export async function updateAvailabilityRule(ruleId, payload) {
  const response = await api.put(`/availability-rules/${ruleId}`, payload);
  return response.data;
}

export async function deleteAvailabilityRule(ruleId) {
  const response = await api.delete(`/availability-rules/${ruleId}`);
  return response.data;
}

// --- Availability Exceptions ---

export async function getAvailabilityExceptions(clinicId) {
  const response = await api.get(`/clinics/${clinicId}/availability-exceptions`);
  return response.data;
}

export async function createAvailabilityException(clinicId, payload) {
  const response = await api.post(`/clinics/${clinicId}/availability-exceptions`, payload);
  return response.data;
}

export async function updateAvailabilityException(exceptionId, payload) {
  const response = await api.put(`/availability-exceptions/${exceptionId}`, payload);
  return response.data;
}

export async function deleteAvailabilityException(exceptionId) {
  const response = await api.delete(`/availability-exceptions/${exceptionId}`);
  return response.data;
}
