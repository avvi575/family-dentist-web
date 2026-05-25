import api from './axios'

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
  setupMFA: () => api.post('/auth/mfa/setup'),
  verifyMFA: (code) => api.post('/auth/mfa/verify', { code }),
}

export const assessmentAPI = {
  getQuestionnaire: () => api.get('/assessments/questionnaire'),
  create: (data) => api.post('/assessments', data),
  list: () => api.get('/assessments'),
  get: (id) => api.get(`/assessments/${id}`),
  submit: (id, data) => api.post(`/assessments/${id}/submit`, data),
}

export const appointmentAPI = {
  list: () => api.get('/appointments'),
  get: (id) => api.get(`/appointments/${id}`),
  book: (data) => api.post('/appointments', data),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  join: (id) => api.get(`/appointments/${id}/join`),
  referOffline: (id, data) => api.post(`/appointments/${id}/refer-offline`, data),
}

export const prescriptionAPI = {
  create: (data) => api.post('/prescriptions', data),
  update: (id, data) => api.put(`/prescriptions/${id}`, data),
  push: (id) => api.put(`/prescriptions/${id}/push`),
  myPrescriptions: () => api.get('/patient/prescriptions'),
  doctorPrescriptions: () => api.get('/prescriptions/doctor/my'),
}

export const paymentAPI = {
  initiate: (data) => api.post('/payments/initiate', data),
  capture: (data) => api.post('/payments/capture', data),
  get: (id) => api.get(`/payments/${id}`),
}

export const chatbotAPI = {
  patientChat: (data) => api.post('/chatbot/patient', data),
  doctorChat: (data) => api.post('/chatbot/doctor', data),
  getMessages: (roomId) => api.get(`/chatbot/rooms/${roomId}/messages`),
}

export const educationAPI = {
  articles: (category) => api.get('/education/articles', { params: { category } }),
  article: (slug) => api.get(`/education/articles/${slug}`),
  faqs: (category) => api.get('/education/faqs', { params: { category } }),
}

export const feedbackAPI = {
  submit: (data) => api.post('/feedback', data),
  mine: () => api.get('/feedback/my'),
  forDoctor: (id) => api.get(`/feedback/doctor/${id}`),
}

export const doctorAPI = {
  getProfile: () => api.get('/doctor/profile'),
  createProfile: (data) => api.post('/doctor/profile', data),
  updateProfile: (data) => api.put('/doctor/profile', data),
  listDoctors: (spec) => api.get('/doctor/list', { params: { specialization: spec } }),
  patientHistory: (id) => api.get(`/doctor/patients/${id}/history`),
  clinics: () => api.get('/doctor/clinics'),
  appointments: () => api.get('/doctor/appointments'),
}

export const adminAPI = {
  dashboard: () => api.get('/admin/reports/dashboard'),
  patients: (search) => api.get('/admin/patients', { params: { search } }),
  patientDetail: (id) => api.get(`/admin/patients/${id}`),
  doctors: () => api.get('/admin/doctors'),
  approveDoctor: (id) => api.put(`/admin/doctors/${id}/approve`),
  suspendDoctor: (id) => api.put(`/admin/doctors/${id}/suspend`),
  campaigns: () => api.get('/admin/campaigns'),
  createCampaign: (data) => api.post('/admin/campaigns', data),
  leads: () => api.get('/admin/campaigns/leads/all'),
  updateLead: (id, data) => api.put(`/admin/campaigns/leads/${id}`, data),
  reports: {
    appointments: (params) => api.get('/admin/reports/appointments', { params }),
    revenue: (params) => api.get('/admin/reports/revenue', { params }),
    leads: () => api.get('/admin/reports/leads'),
    users: () => api.get('/admin/reports/users'),
  },
}
