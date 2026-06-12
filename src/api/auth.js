import request from './request'

export function login(data) {
  return request.post('/auth/login', data)
}

export function register(data) {
  return request.post('/auth/register', data)
}

export function getCurrentUser() {
  return request.get('/auth/me')
}

export function changePassword(data) {
  return request.post('/auth/password/change', data)
}

export function resetPassword(data) {
  return request.post('/auth/password/reset', data)
}

export function updateProfile(data) {
  return request.post('/auth/profile/update', data)
}
