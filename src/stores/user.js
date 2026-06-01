import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const username = ref(localStorage.getItem('username') || '张三')
  const email = ref(localStorage.getItem('email') || 'zhangsan@example.com')
  const avatar = ref(localStorage.getItem('avatar') || '')
  const gender = ref(localStorage.getItem('gender') || '男')
  const birthday = ref(localStorage.getItem('birthday') || '1995-03-15')
  const phone = ref(localStorage.getItem('phone') || '138****8888')
  const address = ref(localStorage.getItem('address') || '北京市朝阳区')
  const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')

  const userInfo = computed(() => ({
    username: username.value,
    email: email.value,
    avatar: avatar.value,
    gender: gender.value,
    birthday: birthday.value,
    phone: phone.value,
    address: address.value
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

  function updateProfile(data) {
    if (data.username !== undefined) { username.value = data.username; localStorage.setItem('username', data.username) }
    if (data.email !== undefined) { email.value = data.email; localStorage.setItem('email', data.email) }
    if (data.gender !== undefined) { gender.value = data.gender; localStorage.setItem('gender', data.gender) }
    if (data.birthday !== undefined) { birthday.value = data.birthday; localStorage.setItem('birthday', data.birthday) }
    if (data.phone !== undefined) { phone.value = data.phone; localStorage.setItem('phone', data.phone) }
    if (data.address !== undefined) { address.value = data.address; localStorage.setItem('address', data.address) }
  }

  function updateAvatar(url) {
    avatar.value = url
    localStorage.setItem('avatar', url)
  }

  return {
    username,
    email,
    avatar,
    gender,
    birthday,
    phone,
    address,
    isLoggedIn,
    userInfo,
    login,
    logout,
    updateProfile,
    updateAvatar
  }
})
