import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/luxemarket-backend/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

const ADMIN_TOKEN = 'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiIyIiwiZW1haWwiOiJhZG1pbkBsdXhlbWFya2V0LmNvbSIsInJvbGUiOiJBRE1JTiIsImZpcnN0TmFtZSI6IkFkbWluIiwiaWF0IjoxNzcxODU3NTg3LCJleHAiOjE3NzI0NjIzODd9.I7AxZm9eV-IcXq7OG0ZOBvOdVb_IGJX5e6VDKDDoaCXPTOcowLXsGX59zr3evTN5'

api.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${ADMIN_TOKEN}`
  return config
})

export default api