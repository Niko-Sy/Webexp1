<script setup>
import { useUserStore } from '@/stores/user'
import { User, Message, Calendar, Phone, Location } from '@element-plus/icons-vue'

const userStore = useUserStore()

const profileData = {
  username: userStore.username,
  email: userStore.email,
  gender: '男',
  birthday: '1995-03-15',
  phone: '138****8888',
  address: '北京市朝阳区',
  role: '管理员',
  createTime: '2024-01-10',
  lastLogin: '2024-04-01 10:30:00'
}

const infoFields = [
  { label: '用户名', key: 'username', icon: User },
  { label: '邮箱', key: 'email', icon: Message },
  { label: '性别', key: 'gender' },
  { label: '出生年月', key: 'birthday', icon: Calendar },
  { label: '手机号', key: 'phone', icon: Phone },
  { label: '地址', key: 'address', icon: Location },
  { label: '注册时间', key: 'createTime' },
  { label: '最近登录', key: 'lastLogin' }
]
</script>

<template>
  <div class="animate-fade-in">
    <div class="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
      <!-- Left: Avatar Card -->
      <div class="glass-panel p-6 text-center flex flex-col items-center justify-center">
        <el-avatar
          :size="96"
          :style="{ background: 'linear-gradient(135deg, var(--theme-primary), var(--theme-primary-light))', color: '#fff', fontSize: '36px' }"
        >
          {{ profileData.username.charAt(0) }}
        </el-avatar>
        <h2 class="mt-3 text-lg font-bold" :style="{ color: 'var(--text-primary)' }">{{ profileData.username }}</h2>
        <p class="text-sm mt-1" :style="{ color: 'var(--text-muted)' }">{{ profileData.role }}</p>
        <el-tag type="success" class="mt-2" effect="light">正常</el-tag>
      </div>

      <!-- Right: Profile Details -->
      <div class="glass-panel p-6">
        <h3 class="section-title">个人信息</h3>

        <el-descriptions :column="2" border class="profile-desc">
          <el-descriptions-item
            v-for="field in infoFields"
            :key="field.key"
            :label="field.label"
            :label-style="{ width: '130px' }"
          >
            <div class="flex items-center gap-2">
              <el-icon v-if="field.icon" :style="{ color: 'var(--theme-primary)' }">
                <component :is="field.icon" />
              </el-icon>
              {{ profileData[field.key] }}
            </div>
          </el-descriptions-item>
        </el-descriptions>

        <div class="mt-5 flex gap-3">
          <el-button type="primary">编辑资料</el-button>
          <el-button>修改密码</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

