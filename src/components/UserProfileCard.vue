<script setup>
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import { User, Document, UserFilled } from '@element-plus/icons-vue'

const userStore = useUserStore()
const router = useRouter()

const infoItems = [
  { icon: User, label: '用户名', value: () => userStore.username },
  { icon: Document, label: '邮箱', value: () => userStore.email },
  { icon: UserFilled, label: '角色', value: () => userStore.role }
]
</script>

<template>
  <div class="glass-panel p-5">
    <!-- Avatar & Greeting -->
    <div class="text-center mb-4">
      <el-avatar
        :size="192"
        :src="userStore.avatar"
        :style="{ background: 'linear-gradient(135deg, var(--theme-primary), var(--theme-primary-light))', color: '#fff', fontSize: '36px', margin: '0 auto' }"
      >
        {{ userStore.username.charAt(0) || 'U' }}
      </el-avatar>
      <h2 class="mt-3 text-lg font-bold" :style="{ color: 'var(--text-primary)' }">
        欢迎，{{ userStore.username }}
      </h2>
      <p class="text-sm mt-1" :style="{ color: 'var(--text-muted)' }">{{ userStore.email }}</p>
    </div>

    <el-divider />

    <!-- Info Items -->
    <div class="space-y-3">
      <div
        v-for="item in infoItems"
        :key="item.label"
        class="flex items-center gap-3 p-3 rounded-xl transition-colors duration-200"
        :style="{ background: 'var(--glass-bg)' }"
      >
        <div class="soft-icon-box" style="width: 32px; height: 32px; border-radius: 8px;">
          <el-icon :size="16"><component :is="item.icon" /></el-icon>
        </div>
        <div>
          <p class="text-xs" :style="{ color: 'var(--text-muted)' }">{{ item.label }}</p>
          <p class="text-sm font-medium" :style="{ color: 'var(--text-primary)' }">{{ item.value() }}</p>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="mt-4 flex gap-3">
      <el-button type="primary" class="flex-1" @click="router.push('/main/profile')">
        查看信息
      </el-button>
      <el-button class="flex-1" @click="router.push('/main/users')">
        用户管理
      </el-button>
    </div>
  </div>
</template>
