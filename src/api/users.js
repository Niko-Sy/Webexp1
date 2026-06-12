import request from './request'

export function getUserPage(params) {
  return request.get('/users/page', { params })
}

export function getUserDetail(id) {
  return request.get('/users/detail', { params: { id } })
}

export function createUser(data) {
  return request.post('/users/create', data)
}

export function updateUser(data) {
  return request.post('/users/update', data)
}

export function deleteUser(id) {
  return request.post('/users/delete', { id })
}
