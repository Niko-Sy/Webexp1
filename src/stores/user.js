import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginApi, getCurrentUser } from '@/api/auth'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || '{}')
  } catch {
    return {}
  }
}

export const useUserStore = defineStore('user', () => {
  const storedUser = readStoredUser()

  const token = ref(localStorage.getItem(TOKEN_KEY) || '')
  const id = ref(storedUser.id ?? null)
  const username = ref(storedUser.username || '')
  const email = ref(storedUser.email || '')
  const avatar = ref(storedUser.avatar || '')
  const role = ref(storedUser.role || '')
  const status = ref(storedUser.status || '')
  const phone = ref(storedUser.phone || '')
  const address = ref(storedUser.address || '')

  const isLoggedIn = computed(() => Boolean(token.value))
  const hasUserInfo = computed(() => Boolean(username.value))

  const userInfo = computed(() => ({
    id: id.value,
    username: username.value,
    email: email.value,
    avatar: avatar.value,
    role: role.value,
    status: status.value,
    phone: phone.value,
    address: address.value
  }))

  function persistUser() {
    localStorage.setItem(USER_KEY, JSON.stringify(userInfo.value))
  }

  function setToken(value) {
    token.value = value || ''
    if (token.value) {
      localStorage.setItem(TOKEN_KEY, token.value)
    } else {
      localStorage.removeItem(TOKEN_KEY)
    }
  }

  function setUser(user = {}) {
    id.value = user.id ?? null
    username.value = user.username || ''
    email.value = user.email || ''
    avatar.value = user.avatar || ''
    role.value = user.role || ''
    status.value = user.status || ''
    phone.value = user.phone || ''
    address.value = user.address || ''
    persistUser()
  }

  async function login(credentials) {
    const data = await loginApi(credentials)
    setToken(data.token)
    setUser(data.user)
    return data
  }

  async function fetchCurrentUser() {
    if (!token.value) return null
    const user = await getCurrentUser()
    setUser(user)
    return user
  }

  function logout() {
    setToken('')
    id.value = null
    username.value = ''
    email.value = ''
    avatar.value = ''
    role.value = ''
    status.value = ''
    phone.value = ''
    address.value = ''
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('username')
    localStorage.removeItem('email')
    localStorage.removeItem('avatar')
    localStorage.removeItem('gender')
    localStorage.removeItem('birthday')
    localStorage.removeItem('phone')
    localStorage.removeItem('address')
    localStorage.removeItem('password')
  }

  function updateAvatar(url) {
    avatar.value = url || ''
    persistUser()
  }

  return {
    token,
    id,
    username,
    email,
    avatar,
    role,
    status,
    phone,
    address,
    isLoggedIn,
    hasUserInfo,
    userInfo,
    login,
    logout,
    fetchCurrentUser,
    setUser,
    updateAvatar
  }
})
