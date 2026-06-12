<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import {
  HomeFilled,
  UserFilled,
  User,
  Setting,
  SwitchButton
} from '@element-plus/icons-vue'

const emit = defineEmits(['navigate'])

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const menuItems = [
  { index: '/main/home', icon: HomeFilled, label: '首页' },
  { index: '/main/users', icon: UserFilled, label: '用户管理' },
  { index: '/main/profile', icon: User, label: '个人信息' },
  { index: '/main/settings', icon: Setting, label: '系统设置' }
]

const handleMenuSelect = (index) => {
  router.push(index)
  emit('navigate')
}

const handleLogout = () => {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
  emit('navigate')
}
</script>

<template>
  <aside
    class="h-full flex flex-col transition-colors duration-300"
    :style="{ background: 'var(--sidebar-bg)', backdropFilter: 'blur(var(--glass-blur))', WebkitBackdropFilter: 'blur(var(--glass-blur))' }"
  >
    <!-- User Avatar -->
    <div class="p-5 text-center border-b" :style="{ borderColor: 'var(--divider-color)' }">
      <el-avatar
        :size="48"
        :src="userStore.avatar"
        :style="{ background: 'linear-gradient(135deg, var(--theme-primary), var(--theme-primary-light))', color: '#fff', fontSize: '20px', margin: '0 auto' }"
      >
        {{ userStore.username.charAt(0) || 'U' }}
      </el-avatar>
      <p class="mt-2 text-sm font-semibold" :style="{ color: 'var(--text-primary)' }">{{ userStore.username }}</p>
      <p class="text-xs" :style="{ color: 'var(--text-muted)' }">{{ userStore.email }}</p>
    </div>

    <!-- Menu -->
    <el-menu
      :default-active="route.path"
      :style="{ backgroundColor: 'transparent', borderRight: 'none', flex: '1', display: 'flex', flexDirection: 'column' }"
      text-color="var(--text-secondary)"
      active-text-color="var(--sidebar-active-text)"
      @select="handleMenuSelect"
    >
      <el-menu-item
        v-for="item in menuItems"
        :key="item.index"
        :index="item.index"
      >
        <el-icon><component :is="item.icon" /></el-icon>
        <span>{{ item.label }}</span>
      </el-menu-item>

      <!-- Logout at bottom -->
      <div class="mt-auto pt-4 border-t" :style="{ borderColor: 'var(--divider-color)' }">
        <el-menu-item index="logout" @click="handleLogout">
          <el-icon><SwitchButton /></el-icon>
          <span>退出登录</span>
        </el-menu-item>
      </div>
    </el-menu>
  </aside>
</template>

<style scoped>
.el-menu-item {
  margin: 2px 8px;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.el-menu-item:hover,
.el-menu-item.is-active {
  background-color: var(--sidebar-active-bg) !important;
}
</style>
