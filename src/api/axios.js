import axios from 'axios'

// In dev, Vite proxy forwards /api → localhost backend.
// In production (Vercel), VITE_API_URL points to the Render backend.
const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/v1`
  : '/api/v1'

const api = axios.create({ baseURL })

api.interceptors.response.use(
  r => r,
  async err => {
    if (err.response?.status === 401) {
      const refresh = localStorage.getItem('refresh_token')
      if (refresh) {
        try {
          const { data } = await axios.post(`${baseURL}/auth/token/refresh`, { refresh_token: refresh })
          localStorage.setItem('token', data.access_token)
          api.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`
          err.config.headers['Authorization'] = `Bearer ${data.access_token}`
          return api(err.config)
        } catch {
          localStorage.clear()
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(err)
  }
)

export default api
