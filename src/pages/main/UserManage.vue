<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus, Edit, Delete, View } from '@element-plus/icons-vue'
import { mockUsers } from '@/data/mockUsers'

const STORAGE_KEY = 'app_users'

function loadUsers() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : [...mockUsers]
}
function saveUsers(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

const users = ref(loadUsers())
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

const filteredUsers = computed(() =>
  users.value.filter(u =>
    u.username.includes(searchQuery.value) || u.email.includes(searchQuery.value)
  )
)
const paginatedUsers = computed(() => {
  const s = (currentPage.value - 1) * pageSize.value
  return filteredUsers.value.slice(s, s + pageSize.value)
})
const totalUsers = computed(() => filteredUsers.value.length)

const handlePageChange = (p) => { currentPage.value = p }
const handleSizeChange = (s) => { pageSize.value = s; currentPage.value = 1 }

const getStatusType = (status) => ({ '正常': 'success', '禁用': 'info', '待审核': 'warning' }[status] || 'info')

// --- Dialog ---
const dialogVisible = ref(false)
const dialogMode = ref('view')
const form = reactive({
  id: null, username: '', email: '', gender: '男',
  birthday: '', phone: '', address: '', role: '普通用户', status: '正常', createTime: ''
})

const dialogTitle = computed(() => ({ view: '查看用户', edit: '编辑用户', add: '新增用户' }[dialogMode.value]))

const statusOptions = ['正常', '禁用', '待审核']
const roleOptions = ['管理员', '普通用户']

function resetForm(data = {}) {
  Object.assign(form, {
    id: data.id ?? null,
    username: data.username ?? '',
    email: data.email ?? '',
    gender: data.gender ?? '男',
    birthday: data.birthday ?? '',
    phone: data.phone ?? '',
    address: data.address ?? '',
    role: data.role ?? '普通用户',
    status: data.status ?? '正常',
    createTime: data.createTime ?? ''
  })
}

function openAdd() {
  dialogMode.value = 'add'
  resetForm()
  dialogVisible.value = true
}

function openView(row) {
  dialogMode.value = 'view'
  resetForm(row)
  dialogVisible.value = true
}

function openEdit(row) {
  dialogMode.value = 'edit'
  resetForm(row)
  dialogVisible.value = true
}

function handleSave() {
  if (!form.username.trim() || !form.email.trim()) {
    ElMessage.warning('用户名和邮箱不能为空')
    return
  }

  if (dialogMode.value === 'add') {
    const maxId = users.value.reduce((m, u) => Math.max(m, u.id), 0)
    users.value.push({ ...form, id: maxId + 1, createTime: new Date().toISOString().slice(0, 10) })
    ElMessage.success('新增成功')
  } else {
    const idx = users.value.findIndex(u => u.id === form.id)
    if (idx !== -1) users.value.splice(idx, 1, { ...form })
    ElMessage.success('修改成功')
  }
  saveUsers(users.value)
  dialogVisible.value = false
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定要删除用户 ${row.username} 吗？`, '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(() => {
    users.value = users.value.filter(u => u.id !== row.id)
    saveUsers(users.value)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<template>
  <div class="animate-fade-in">
    <div class="glass-panel p-6 md:p-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 class="text-xl font-bold" :style="{ color: 'var(--text-primary)' }">用户管理</h2>
        <div class="flex flex-col sm:flex-row items-center gap-3">
          <el-input v-model="searchQuery" :prefix-icon="Search" placeholder="搜索用户名或邮箱" clearable class="w-full sm:w-72" />
          <el-button type="primary" :icon="Plus" @click="openAdd">新增用户</el-button>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <el-table :data="paginatedUsers" stripe style="width: 100%" class="user-table">
          <el-table-column prop="id" label="编号" width="80" />
          <el-table-column prop="username" label="用户名" width="120" />
          <el-table-column prop="email" label="邮箱" min-width="200" />
          <el-table-column prop="gender" label="性别" width="80" />
          <el-table-column prop="birthday" label="出生年月" width="120" />
          <el-table-column prop="role" label="角色" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)" effect="light">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="注册时间" width="120" />
          <el-table-column label="操作" width="256" fixed="right">
            <template #default="{ row }">
              <div class="flex items-center gap-2">
                <el-button type="primary" size="small" :icon="View" @click="openView(row)">查看</el-button>
                <el-button type="warning" size="small" :icon="Edit" @click="openEdit(row)">编辑</el-button>
                <el-button size="small" type="danger" :icon="Delete" @click="handleDelete(row)">删除</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- Pagination -->
      <div class="flex justify-center mt-6">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[5, 10, 20, 50]"
          :total="totalUsers"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </div>

    <!-- Dialog -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="560px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <!-- 查看 -->
      <template v-if="dialogMode === 'view'">
        <div class="grid grid-cols-2 gap-x-6 gap-y-4">
          <div v-for="item in [
            { label: '编号', val: form.id },
            { label: '用户名', val: form.username },
            { label: '邮箱', val: form.email },
            { label: '性别', val: form.gender },
            { label: '出生年月', val: form.birthday },
            { label: '角色', val: form.role },
            { label: '状态', val: form.status },
            { label: '注册时间', val: form.createTime }
          ]" :key="item.label">
            <p class="text-xs" style="color: var(--text-muted)">{{ item.label }}</p>
            <p class="text-sm font-medium mt-1" style="color: var(--text-primary)">{{ item.val }}</p>
          </div>
        </div>
      </template>

      <!-- 编辑 / 新增 -->
      <template v-else>
        <el-form label-width="80px" label-position="left">
          <el-form-item label="用户名">
            <el-input v-model="form.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="form.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item label="性别">
            <el-radio-group v-model="form.gender">
              <el-radio value="男">男</el-radio>
              <el-radio value="女">女</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="出生年月">
            <el-date-picker
              v-model="form.birthday"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择日期"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="form.phone" placeholder="请输入手机号" />
          </el-form-item>
          <el-form-item label="地址">
            <el-input v-model="form.address" placeholder="请输入地址" />
          </el-form-item>
          <el-form-item label="角色">
            <el-select v-model="form.role" style="width: 100%">
              <el-option v-for="r in roleOptions" :key="r" :label="r" :value="r" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="form.status" style="width: 100%">
              <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
            </el-select>
          </el-form-item>
        </el-form>
      </template>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">
            {{ dialogMode === 'view' ? '关闭' : '取消' }}
          </el-button>
          <el-button v-if="dialogMode !== 'view'" type="primary" @click="handleSave">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.user-table :deep(.el-table__cell) {
  padding: 14px 0 !important;
}

.user-table :deep(.el-table__header th) {
  font-size: 14px;
  padding: 16px 0 !important;
}

.user-table :deep(.el-table__body td) {
  font-size: 14px;
}

.user-table :deep(.el-table__body td:first-child),
.user-table :deep(.el-table__header th:first-child) {
  padding-left: 16px !important;
}

.user-table :deep(.el-table__fixed-right) {
  background-color: var(--glass-bg-strong) !important;
}

.user-table :deep(.el-table__fixed-right::before) {
  display: none;
}

.user-table :deep(.el-table__body tr:hover > td.el-table__cell) {
  background: var(--theme-primary-soft) !important;
}

.user-table :deep(.el-table__body tr.el-table__row--striped td.el-table__cell) {
  background: var(--glass-bg) !important;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
