<script setup>
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { Fold, SwitchButton, User } from '@element-plus/icons-vue'
import ThemeSwitcher from './ThemeSwitcher.vue'

const emit = defineEmits(['toggle-sidebar'])

const userStore = useUserStore()
const router = useRouter()

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  }).catch(() => {})
}
</script>

<template>
  <header
    class="flex items-center justify-between px-4 md:px-6 border-b transition-colors duration-300"
    :style="{
      height: 'var(--header-height)',
      background: 'var(--header-bg)',
      backdropFilter: 'blur(var(--glass-blur))',
      WebkitBackdropFilter: 'blur(var(--glass-blur))',
      borderColor: 'var(--header-border)',
      position: 'relative',
      zIndex: 10
    }"
  >
    <div class="flex items-center gap-3">
      <el-button
        :icon="Fold"
        text
        @click="emit('toggle-sidebar')"
      />
      <h1 class="text-base md:text-lg font-semibold" :style="{ color: 'var(--text-primary)' }">
        信息管理系统
      </h1>
    </div>

    <div class="flex items-center gap-3">
      <ThemeSwitcher />

      <el-dropdown trigger="click">
        <div class="flex items-center gap-2 cursor-pointer">
          <el-avatar
            :size="32"
            :src="userStore.avatar"
            :style="{ background: 'linear-gradient(135deg, var(--theme-primary), var(--theme-primary-light))', color: '#fff' }"
          >
            {{ userStore.username.charAt(0) || 'U' }}
          </el-avatar>
          <span class="hidden md:inline text-sm font-medium" :style="{ color: 'var(--text-primary)' }">
            {{ userStore.username }}
          </span>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="router.push('/main/profile')">
              <el-icon><User /></el-icon>
              个人信息
            </el-dropdown-item>
            <el-dropdown-item divided @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>
