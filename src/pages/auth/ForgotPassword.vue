<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Message, Lock } from '@element-plus/icons-vue'
import AuthCard from '@/components/AuthCard.vue'
import { resetPassword } from '@/api/auth'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  email: '',
  newPassword: '',
  confirmPassword: ''
})

const validateEmail = (rule, value, callback) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!value) {
    callback(new Error('请输入邮箱'))
  } else if (!emailRegex.test(value)) {
    callback(new Error('请输入正确的邮箱格式'))
  } else {
    callback()
  }
}

const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请再次输入密码'))
  } else if (value !== form.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  email: [
    { required: true, validator: validateEmail, trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    await resetPassword({
      username: form.username,
      email: form.email,
      newPassword: form.newPassword,
      confirmPassword: form.confirmPassword
    })
    ElMessage.success('密码重置成功，请重新登录')
    router.push('/login')
  } catch (error) {
    ElMessage.error(error.message || '密码重置失败')
  } finally {
    loading.value = false
  }
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<template>
  <AuthCard title="修改密码" subtitle="请填写以下信息以重置密码" wide>
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Left: Account Verification -->
        <div>
          <h3 class="text-lg font-semibold mb-4" :style="{ color: 'var(--text-primary)' }">账号验证</h3>
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="form.username"
              :prefix-icon="User"
              placeholder="请输入用户名"
            />
          </el-form-item>

          <el-form-item label="邮箱" prop="email">
            <el-input
              v-model="form.email"
              :prefix-icon="Message"
              placeholder="请输入邮箱"
            />
          </el-form-item>
        </div>

        <!-- Right: New Password -->
        <div>
          <h3 class="text-lg font-semibold mb-4" :style="{ color: 'var(--text-primary)' }">设置新密码</h3>
          <el-form-item label="新密码" prop="newPassword">
            <el-input
              v-model="form.newPassword"
              type="password"
              :prefix-icon="Lock"
              placeholder="请输入新密码"
              show-password
            />
          </el-form-item>

          <el-form-item label="确认新密码" prop="confirmPassword">
            <el-input
              v-model="form.confirmPassword"
              type="password"
              :prefix-icon="Lock"
              placeholder="请再次输入新密码"
              show-password
            />
          </el-form-item>
        </div>
      </div>
    </el-form>

    <!-- Bottom Buttons -->
    <div class="flex justify-between mt-4 pt-3" :style="{ borderTop: '1px solid var(--divider-color)' }">
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        确认修改
      </el-button>
      <el-link @click="goToLogin" :style="{ color: 'var(--text-muted)' }">返回登录</el-link>
    </div>
  </AuthCard>
</template>
