<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Message, Lock, Calendar, Upload } from '@element-plus/icons-vue'
import AuthCard from '@/components/AuthCard.vue'

const router = useRouter()
const formRef = ref(null)
const imageUrl = ref('')

const form = reactive({
  username: '',
  email: '',
  password: '',
  birthday: ''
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

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 16, message: '用户名长度在 2 到 16 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, validator: validateEmail, trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于 6 位', trigger: 'blur' }
  ],
  birthday: [
    { required: true, message: '请选择出生年月', trigger: 'change' }
  ]
}

const handleAvatarChange = (uploadFile) => {
  if (uploadFile.raw) {
    imageUrl.value = URL.createObjectURL(uploadFile.raw)
  }
}

const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB')
    return false
  }
  return true
}

const handleRegister = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('注册成功，请登录')
      router.push('/login')
    }
  })
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<template>
  <AuthCard title="注册新用户" subtitle="创建您的账号" wide>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Left: Form -->
      <div>
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
        >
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

          <el-form-item label="密码" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              :prefix-icon="Lock"
              placeholder="请输入密码"
              show-password
            />
          </el-form-item>

          <el-form-item label="出生年月" prop="birthday">
            <el-date-picker
              v-model="form.birthday"
              type="month"
              placeholder="选择出生年月"
              style="width: 100%"
            />
          </el-form-item>
        </el-form>
      </div>

      <!-- Right: Avatar Upload -->
      <div class="flex flex-col items-center justify-center">
        <h3 class="text-lg font-semibold mb-4" :style="{ color: 'var(--text-primary)' }">上传头像</h3>
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          :on-change="handleAvatarChange"
          :before-upload="beforeAvatarUpload"
          action="#"
          :auto-upload="false"
        >
          <div
            v-if="imageUrl"
            class="w-24 h-24 rounded-full overflow-hidden"
          >
            <img :src="imageUrl" class="w-full h-full object-cover" />
          </div>
          <div
            v-else
            class="w-24 h-24 rounded-full flex flex-col items-center justify-center cursor-pointer transition-colors"
            :style="{ border: '2px dashed var(--input-border)', color: 'var(--text-muted)' }"
          >
            <Upload :size="24" />
            <span class="text-xs mt-1">点击上传</span>
          </div>
        </el-upload>
        <p class="text-xs mt-3" :style="{ color: 'var(--text-muted)' }">支持 JPG、PNG 格式，不超过 2MB</p>
      </div>
    </div>

    <!-- Bottom Buttons -->
    <div class="flex justify-between mt-4 pt-3" :style="{ borderTop: '1px solid var(--divider-color)' }">
      <el-button type="primary" @click="handleRegister">
        注册用户
      </el-button>
      <el-link @click="goToLogin" :style="{ color: 'var(--text-muted)' }">返回登录</el-link>
    </div>
  </AuthCard>
</template>
