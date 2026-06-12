import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

function clearAuthAndRedirect() {
  [
    'token',
    'user',
    'isLoggedIn',
    'username',
    'email',
    'avatar',
    'gender',
    'birthday',
    'phone',
    'address',
    'password'
  ].forEach((key) => localStorage.removeItem(key))

  if (window.location.pathname !== '/login') {
    window.location.href = '/login'
  }
}

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (response) => {
    const res = response.data

    if (res?.code === 200) {
      return res.data
    }

    const error = new Error(res?.message || '请求失败')
    error.code = res?.code

    if (res?.code === 401) {
      clearAuthAndRedirect()
    }

    return Promise.reject(error)
  },
  (error) => {
    const status = error.response?.status
    const data = error.response?.data
    const message = data?.message || error.message || '网络请求失败'
    const normalizedError = new Error(message)
    normalizedError.code = data?.code || status

    if (status === 401 || data?.code === 401) {
      clearAuthAndRedirect()
    }

    return Promise.reject(normalizedError)
  }
)

export default request
