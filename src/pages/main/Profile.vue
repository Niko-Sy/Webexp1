<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { updateProfile as updateProfileApi, changePassword } from '@/api/auth'
import { uploadImage } from '@/api/upload'
import { User, Message, Phone, Location, Upload } from '@element-plus/icons-vue'

const userStore = useUserStore()
const avatarUploading = ref(false)

const profileData = computed(() => ({
  username: userStore.username,
  email: userStore.email,
  avatar: userStore.avatar,
  // phone: userStore.phone,
  // address: userStore.address,
  role: userStore.role,
  status: userStore.status
}))

const infoFields = [
  { label: '用户名', key: 'username', icon: User },
  { label: '邮箱', key: 'email', icon: Message },
  { label: '角色', key: 'role' },
  { label: '状态', key: 'status' },
  // { label: '手机号', key: 'phone', icon: Phone },
  // { label: '地址', key: 'address', icon: Location }
]

// --- 编辑资料 ---
const editVisible = ref(false)
const profileSaving = ref(false)
const editForm = reactive({
  username: '', email: ''
})

function openEdit() {
  Object.assign(editForm, {
    username: userStore.username,
    email: userStore.email
  })
  editVisible.value = true
}

async function handleSaveProfile() {
  if (!editForm.username.trim() || !editForm.email.trim()) {
    ElMessage.warning('用户名和邮箱不能为空')
    return
  }

  profileSaving.value = true
  try {
    await updateProfileApi({
      ...editForm,
      avatar: userStore.avatar
    })
    await userStore.fetchCurrentUser()
    editVisible.value = false
    ElMessage.success('资料修改成功')
  } catch (error) {
    ElMessage.error(error.message || '资料修改失败')
  } finally {
    profileSaving.value = false
  }
}

function validateAvatarFile(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/bmp']
  const allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp']
  const ext = file.name.split('.').pop()?.toLowerCase()
  const isImage = allowedTypes.includes(file.type) || allowedExts.includes(ext)
  const isLt5M = file.size / 1024 / 1024 <= 5

  if (!isImage) {
    ElMessage.error('仅支持 jpg、jpeg、png、gif、webp、bmp 图片')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过 5MB')
    return false
  }
  return true
}

async function handleAvatarChange(uploadFile) {
  const file = uploadFile.raw
  if (!file || !validateAvatarFile(file)) return

  avatarUploading.value = true
  try {
    const data = await uploadImage(file)
    const avatarUrl = data.fullUrl || data.url
    await updateProfileApi({ avatar: avatarUrl })
    userStore.updateAvatar(avatarUrl)
    await userStore.fetchCurrentUser()
    ElMessage.success('头像上传成功')
  } catch (error) {
    ElMessage.error(error.message || '头像上传失败')
  } finally {
    avatarUploading.value = false
  }
}

// --- 修改密码 ---
const pwdVisible = ref(false)
const pwdSaving = ref(false)
const pwdForm = reactive({ oldPassword: '', newPassword: '', confirmPassword: '' })

function openPwdDialog() {
  pwdForm.oldPassword = ''
  pwdForm.newPassword = ''
  pwdForm.confirmPassword = ''
  pwdVisible.value = true
}

async function handleChangePwd() {
  if (!pwdForm.oldPassword || !pwdForm.newPassword || !pwdForm.confirmPassword) {
    ElMessage.warning('请填写所有密码字段')
    return
  }
  if (pwdForm.newPassword !== pwdForm.confirmPassword) {
    ElMessage.warning('两次输入的新密码不一致')
    return
  }
  if (pwdForm.newPassword.length < 6) {
    ElMessage.warning('新密码至少 6 位')
    return
  }

  pwdSaving.value = true
  try {
    await changePassword({ ...pwdForm })
    pwdVisible.value = false
    ElMessage.success('密码修改成功')
  } catch (error) {
    ElMessage.error(error.message || '密码修改失败')
  } finally {
    pwdSaving.value = false
  }
}
</script>

<template>
  <div class="animate-fade-in">
    <div class="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
      <!-- Left: Avatar Card -->
      <div class="glass-panel p-6 text-center flex flex-col items-center justify-center">
        <el-avatar
          :size="96"
          :src="profileData.avatar"
          :style="{ background: 'linear-gradient(135deg, var(--theme-primary), var(--theme-primary-light))', color: '#fff', fontSize: '36px' }"
        >
          {{ profileData.username.charAt(0) || 'U' }}
        </el-avatar>
        <h2 class="mt-3 text-lg font-bold" style="color: var(--text-primary)">{{ profileData.username }}</h2>
        <p class="text-sm mt-1" style="color: var(--text-muted)">{{ profileData.role }}</p>
        <el-tag type="success" class="mt-2" effect="light">{{ profileData.status || '正常' }}</el-tag>
        <el-upload
          class="mt-4"
          :show-file-list="false"
          :auto-upload="false"
          :on-change="handleAvatarChange"
          action="#"
        >
          <el-button :icon="Upload" :loading="avatarUploading">上传头像</el-button>
        </el-upload>
      </div>

      <!-- Right: Profile Details -->
      <div class="glass-panel p-6">
        <h3 class="section-title">个人信息</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            v-for="field in infoFields"
            :key="field.key"
            class="glass-surface p-4 flex items-start gap-3 card-hover"
          >
            <div class="soft-icon-box shrink-0">
              <el-icon v-if="field.icon"><component :is="field.icon" /></el-icon>
              <span v-else class="text-xs font-bold">{{ field.label.charAt(0) }}</span>
            </div>
            <div class="min-w-0">
              <p class="text-xs" style="color: var(--text-muted)">{{ field.label }}</p>
              <p class="text-sm font-medium mt-0.5 truncate" style="color: var(--text-primary)">
                {{ profileData[field.key] }}
              </p>
            </div>
          </div>
        </div>

        <div class="mt-5 flex gap-3">
          <el-button type="primary" @click="openEdit">编辑资料</el-button>
          <el-button @click="openPwdDialog">修改密码</el-button>
        </div>
      </div>
    </div>

    <!-- 编辑资料弹窗 -->
    <el-dialog v-model="editVisible" title="编辑资料" width="520px" :close-on-click-modal="false" destroy-on-close>
      <el-form label-width="80px" label-position="left" >
        <el-form-item label="用户名">
          <el-input v-model="editForm.username" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="editForm.email" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="editVisible = false">取消</el-button>
          <el-button type="primary" :loading="profileSaving" @click="handleSaveProfile">保存</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 修改密码弹窗 -->
    <el-dialog v-model="pwdVisible" title="修改密码" width="440px" :close-on-click-modal="false" destroy-on-close>
      <el-form label-width="80px" label-position="left" >
        <el-form-item label="原密码">
          <el-input v-model="pwdForm.oldPassword" type="password" show-password placeholder="请输入原密码" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="pwdForm.newPassword" type="password" show-password placeholder="至少 6 位" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="pwdForm.confirmPassword" type="password" show-password placeholder="再次输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="pwdVisible = false">取消</el-button>
          <el-button type="primary" :loading="pwdSaving" @click="handleChangePwd">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
