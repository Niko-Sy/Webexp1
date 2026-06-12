<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { User, Lock, ChatDotRound, Memo, Wallet } from '@element-plus/icons-vue'
import AuthCard from '@/components/AuthCard.vue'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const handleLogin = async () => {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    await userStore.login({
      username: form.username,
      password: form.password
    })
    ElMessage.success('登录成功')
    router.push('/main/home')
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthCard login>
    <!-- Left: Social Login -->
    <div class="login-social">
      <div class="login-social__inner">
        <h1 class="login-social__title">后台信息管理系统</h1>
        <p class="login-social__subtitle">现代化管理后台，高效简洁</p>

        <div class="login-social__buttons">
          <button class="social-btn social-btn--qq">
            <el-icon :size="20"><ChatDotRound /></el-icon>
            <span>QQ 登录</span>
          </button>
          <button class="social-btn social-btn--wechat">
            <el-icon :size="20"><Memo /></el-icon>
            <span>微信登录</span>
          </button>
          <button class="social-btn social-btn--alipay">
            <el-icon :size="20"><Wallet /></el-icon>
            <span>支付宝登录</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Right: Login Form -->
    <div class="login-form">
      <div class="mb-6">
        <h1 class="text-xl font-bold mb-1" :style="{ color: 'var(--text-primary)' }">欢迎回来</h1>
        <p class="text-sm" :style="{ color: 'var(--text-muted)' }">请登录您的账号</p>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        @submit.prevent="handleLogin"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="form.username"
            :prefix-icon="User"
            placeholder="请输入用户名"
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            :prefix-icon="Lock"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            class="w-full"
            size="large"
            :loading="loading"
            @click="handleLogin"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>

      <div class="flex justify-center gap-4 mt-5 pt-4" :style="{ borderTop: '1px solid var(--divider-color)' }">
        <el-link @click="router.push('/register')" :style="{ color: 'var(--text-muted)' }">注册账户</el-link>
        <span :style="{ color: 'var(--text-muted)' }">|</span>
        <el-link @click="router.push('/forgot-password')" :style="{ color: 'var(--text-muted)' }">忘记密码</el-link>
      </div>
    </div>
  </AuthCard>
</template>

<style scoped>
.login-social {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 36px 28px;
  background: #eef1ff;
  border-right: 1px solid var(--divider-color);
}

.login-social__title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.login-social__subtitle {
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: 32px;
}

.login-social__buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  color: #fff;
  width: 100%;
}

.social-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.social-btn--qq {
  background: linear-gradient(135deg, #12b7f5, #0099e5);
}

.social-btn--wechat {
  background: linear-gradient(135deg, #07c160, #06ad56);
}

.social-btn--alipay {
  background: linear-gradient(135deg, #1677ff, #0958d9);
}

.login-form {
  padding: 36px 28px;
}

@media (max-width: 800px) {
  .login-social {
    border-right: none;
    border-bottom: 1px solid var(--divider-color);
    padding: 24px 20px;
  }

  .login-social__buttons {
    flex-direction: row;
    gap: 8px;
  }

  .social-btn {
    padding: 10px 12px;
    font-size: 13px;
    gap: 6px;
  }

  .login-form {
    padding: 24px 20px;
  }
}
</style>
