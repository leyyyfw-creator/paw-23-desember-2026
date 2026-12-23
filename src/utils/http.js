import axios from 'axios'
const http = axios.create({
  baseURL: 'http://localhost:3000/api',
})

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('paw2-auth')

    if(token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

export default http
