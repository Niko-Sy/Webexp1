<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { User, Message, Calendar, Phone, Location } from '@element-plus/icons-vue'

const userStore = useUserStore()

const profileData = computed(() => ({
  username: userStore.username,
  email: userStore.email,
  gender: userStore.gender,
  birthday: userStore.birthday,
  phone: userStore.phone,
  address: userStore.address,
  role: '管理员',
  createTime: '2024-01-10',
  lastLogin: '2024-04-01 10:30:00'
}))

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

// --- 编辑资料 ---
const editVisible = ref(false)
const editForm = reactive({
  username: '', email: '', gender: '男', birthday: '', phone: '', address: ''
})

function openEdit() {
  Object.assign(editForm, {
    username: userStore.username,
    email: userStore.email,
    gender: userStore.gender,
    birthday: userStore.birthday,
    phone: userStore.phone,
    address: userStore.address
  })
  editVisible.value = true
}

function handleSaveProfile() {
  if (!editForm.username.trim() || !editForm.email.trim()) {
    ElMessage.warning('用户名和邮箱不能为空')
    return
  }
  userStore.updateProfile({ ...editForm })
  editVisible.value = false
  ElMessage.success('资料修改成功')
}

// --- 修改密码 ---
const pwdVisible = ref(false)
const pwdForm = reactive({ oldPwd: '', newPwd: '', confirmPwd: '' })

function openPwdDialog() {
  pwdForm.oldPwd = ''
  pwdForm.newPwd = ''
  pwdForm.confirmPwd = ''
  pwdVisible.value = true
}

function handleChangePwd() {
  if (!pwdForm.oldPwd || !pwdForm.newPwd || !pwdForm.confirmPwd) {
    ElMessage.warning('请填写所有密码字段')
    return
  }
  if (pwdForm.newPwd !== pwdForm.confirmPwd) {
    ElMessage.warning('两次输入的新密码不一致')
    return
  }
  if (pwdForm.newPwd.length < 6) {
    ElMessage.warning('新密码至少 6 位')
    return
  }
  const storedPwd = localStorage.getItem('password') || '123456'
  if (pwdForm.oldPwd !== storedPwd) {
    ElMessage.error('原密码错误')
    return
  }
  localStorage.setItem('password', pwdForm.newPwd)
  pwdVisible.value = false
  ElMessage.success('密码修改成功')
}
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
        <h2 class="mt-3 text-lg font-bold" style="color: var(--text-primary)">{{ profileData.username }}</h2>
        <p class="text-sm mt-1" style="color: var(--text-muted)">{{ profileData.role }}</p>
        <el-tag type="success" class="mt-2" effect="light">正常</el-tag>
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
        <el-form-item label="性别">
          <el-radio-group v-model="editForm.gender">
            <el-radio value="男">男</el-radio>
            <el-radio value="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="出生年月">
          <el-date-picker v-model="editForm.birthday" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="editForm.address" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="editVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSaveProfile">保存</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 修改密码弹窗 -->
    <el-dialog v-model="pwdVisible" title="修改密码" width="440px" :close-on-click-modal="false" destroy-on-close>
      <el-form label-width="80px" label-position="left" >
        <el-form-item label="原密码">
          <el-input v-model="pwdForm.oldPwd" type="password" show-password placeholder="请输入原密码" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="pwdForm.newPwd" type="password" show-password placeholder="至少 6 位" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="pwdForm.confirmPwd" type="password" show-password placeholder="再次输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="pwdVisible = false">取消</el-button>
          <el-button type="primary" @click="handleChangePwd">确定</el-button>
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
