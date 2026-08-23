import api from '../../../services/api';

/**
 * Fetch backend-generated slots for a consultation type on a given date.
 * GET /api/v1/consultation-types/:consultationTypeId/available-slots?date=YYYY-MM-DD
 *
 * Slots are generated entirely server-side by SlotGenerationService — the
 * response is rendered verbatim and never recomputed on the client.
 */
export async function getAvailableSlots(consultationTypeId, date) {
  const response = await api.get(
    `/consultation-types/${consultationTypeId}/available-slots`,
    { params: { date } }
  );
  return response.data;
}

/**
 * Book an appointment.
 * POST /api/v1/appointments
 *
 * Payload: { consultationTypeId, appointmentStart, reasonForVisit }
 * appointmentEnd is derived by the backend from the consultation type's
 * slot duration and must not be sent.
 */
export async function bookAppointment(payload) {
  const response = await api.post('/appointments', payload);
  return response.data;
}

/**
 * Fetch the authenticated patient's appointments.
 * GET /api/v1/appointments/me
 */
export async function getMyAppointments() {
  const response = await api.get('/appointments/me');
  return response.data;
}

/**
 * Fetch details of a single appointment.
 * GET /api/v1/appointments/:appointmentId
 */
export async function getAppointmentDetails(appointmentId) {
  const response = await api.get(`/appointments/${appointmentId}`);
  return response.data;
}

/**
 * Cancel an appointment.
 * PUT /api/v1/appointments/:appointmentId/cancel
 */
export async function cancelAppointment(appointmentId) {
  const response = await api.put(`/appointments/${appointmentId}/cancel`);
  return response.data;
}

