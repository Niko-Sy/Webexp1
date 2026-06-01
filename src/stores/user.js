import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const username = ref(localStorage.getItem('username') || '张三')
  const email = ref(localStorage.getItem('email') || 'zhangsan@example.com')
  const avatar = ref(localStorage.getItem('avatar') || '')
  const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')

  const userInfo = computed(() => ({
    username: username.value,
    email: email.value,
    avatar: avatar.value
  }))

  function login(user) {
    username.value = user.username || '张三'
    email.value = user.email || 'zhangsan@example.com'
    avatar.value = user.avatar || ''
    isLoggedIn.value = true
    localStorage.setItem('username', username.value)
    localStorage.setItem('email', email.value)
    localStorage.setItem('isLoggedIn', 'true')
  }

  function logout() {
    isLoggedIn.value = false
    localStorage.removeItem('isLoggedIn')
  }

  function updateAvatar(url) {
    avatar.value = url
    localStorage.setItem('avatar', url)
  }

  return {
    username,
    email,
    avatar,
    isLoggedIn,
    userInfo,
    login,
    logout,
    updateAvatar
  }
})
