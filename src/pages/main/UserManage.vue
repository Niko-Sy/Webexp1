<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus, Edit, Delete, View } from '@element-plus/icons-vue'
import {
  getUserPage,
  getUserDetail,
  createUser,
  updateUser,
  deleteUser
} from '@/api/users'

const users = ref([])
const searchQuery = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const totalUsers = ref(0)
const tableLoading = ref(false)
const saving = ref(false)

const statusOptions = ['正常', '禁用', '待审核']
const roleOptions = ['管理员', '普通用户']

const getStatusType = (status) => ({ '正常': 'success', '禁用': 'info', '待审核': 'warning' }[status] || 'info')

function formatDateTime(value) {
  if (!value) return ''
  return String(value).replace('T', ' ').slice(0, 19)
}

async function fetchUsers() {
  tableLoading.value = true
  try {
    const data = await getUserPage({
      pageNum: currentPage.value,
      pageSize: pageSize.value,
      keyword: searchQuery.value.trim(),
      status: statusFilter.value
    })

    users.value = data.records || []
    totalUsers.value = data.total || 0
    currentPage.value = data.pageNum || currentPage.value
    pageSize.value = data.pageSize || pageSize.value
  } catch (error) {
    ElMessage.error(error.message || '用户列表加载失败')
  } finally {
    tableLoading.value = false
  }
}

const handleSearch = () => {
  currentPage.value = 1
  fetchUsers()
}

const handlePageChange = (p) => {
  currentPage.value = p
  fetchUsers()
}

const handleSizeChange = (s) => {
  pageSize.value = s
  currentPage.value = 1
  fetchUsers()
}

// --- Dialog ---
const dialogVisible = ref(false)
const dialogMode = ref('view')
const form = reactive({
  id: null,
  username: '',
  email: '',
  gender: '男',
  birthday: '',
  phone: '',
  province: '',
  city: '',
  address: '',
  zip: '',
  role: '普通用户',
  status: '正常',
  createTime: '',
  updateTime: ''
})

const dialogTitle = computed(() => ({ view: '查看用户', edit: '编辑用户', add: '新增用户' }[dialogMode.value]))

function resetForm(data = {}) {
  Object.assign(form, {
    id: data.id ?? null,
    username: data.username ?? '',
    email: data.email ?? '',
    gender: data.gender ?? '男',
    birthday: data.birthday ?? '',
    phone: data.phone ?? '',
    province: data.province ?? '',
    city: data.city ?? '',
    address: data.address ?? '',
    zip: data.zip ?? '',
    role: data.role ?? '普通用户',
    status: data.status ?? '正常',
    createTime: data.createTime ?? '',
    updateTime: data.updateTime ?? ''
  })
}

function buildPayload() {
  return {
    id: form.id,
    username: form.username,
    email: form.email,
    gender: form.gender,
    birthday: form.birthday,
    phone: form.phone,
    province: form.province,
    city: form.city,
    address: form.address,
    zip: form.zip,
    role: form.role,
    status: form.status
  }
}

function openAdd() {
  dialogMode.value = 'add'
  resetForm()
  dialogVisible.value = true
}

async function openView(row) {
  dialogMode.value = 'view'
  resetForm(row)
  dialogVisible.value = true

  try {
    const detail = await getUserDetail(row.id)
    resetForm(detail)
  } catch (error) {
    ElMessage.error(error.message || '用户详情加载失败')
  }
}

async function openEdit(row) {
  dialogMode.value = 'edit'
  resetForm(row)
  dialogVisible.value = true

  try {
    const detail = await getUserDetail(row.id)
    resetForm(detail)
  } catch (error) {
    ElMessage.error(error.message || '用户详情加载失败')
  }
}

async function handleSave() {
  if (!form.username.trim()) {
    ElMessage.warning('用户名不能为空')
    return
  }

  saving.value = true
  try {
    if (dialogMode.value === 'add') {
      const { id, ...payload } = buildPayload()
      await createUser(payload)
      ElMessage.success('新增成功')
    } else {
      await updateUser(buildPayload())
      ElMessage.success('修改成功')
    }
    dialogVisible.value = false
    fetchUsers()
  } catch (error) {
    ElMessage.error(error.message || '保存失败')
  } finally {
    saving.value = false
  }
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定要删除用户 ${row.username} 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteUser(row.id)
      ElMessage.success('删除成功')
      if (users.value.length === 1 && currentPage.value > 1) {
        currentPage.value -= 1
      }
      fetchUsers()
    } catch (error) {
      ElMessage.error(error.message || '删除失败')
    }
  }).catch(() => {})
}

onMounted(fetchUsers)
</script>

<template>
  <div class="animate-fade-in">
    <div class="glass-panel p-6 md:p-8">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h2 class="text-xl font-bold" :style="{ color: 'var(--text-primary)' }">用户管理</h2>
        <div class="flex flex-col sm:flex-row items-center gap-3">
          <el-input
            v-model="searchQuery"
            :prefix-icon="Search"
            placeholder="搜索用户名、邮箱或手机号"
            clearable
            class="w-full sm:w-72"
            @clear="handleSearch"
            @keyup.enter="handleSearch"
          />
          <el-select v-model="statusFilter" clearable placeholder="状态" class="w-full sm:w-32" @change="handleSearch">
            <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
          </el-select>
          <el-button :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button type="primary" :icon="Plus" @click="openAdd">新增用户</el-button>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <el-table v-loading="tableLoading" :data="users" stripe style="width: 100%" class="user-table">
          <el-table-column prop="id" label="编号" width="80" />
          <el-table-column prop="username" label="用户名" width="120" />
          <el-table-column prop="email" label="邮箱" min-width="200" />
          <el-table-column prop="gender" label="性别" width="80" />
          <el-table-column prop="birthday" label="出生日期" width="120" />
          <el-table-column prop="phone" label="手机号" width="140" />
          <el-table-column prop="role" label="角色" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)" effect="light">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="注册时间" width="170">
            <template #default="{ row }">{{ formatDateTime(row.createTime) }}</template>
          </el-table-column>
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
      width="640px"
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
            { label: '出生日期', val: form.birthday },
            { label: '手机号', val: form.phone },
            { label: '省份', val: form.province },
            { label: '城市', val: form.city },
            { label: '地址', val: form.address },
            { label: '邮编', val: form.zip },
            { label: '角色', val: form.role },
            { label: '状态', val: form.status },
            { label: '注册时间', val: formatDateTime(form.createTime) },
            { label: '更新时间', val: formatDateTime(form.updateTime) }
          ]" :key="item.label">
            <p class="text-xs" style="color: var(--text-muted)">{{ item.label }}</p>
            <p class="text-sm font-medium mt-1" style="color: var(--text-primary)">{{ item.val }}</p>
          </div>
        </div>
      </template>

      <!-- 编辑 / 新增 -->
      <template v-else>
        <el-form label-width="80px" label-position="left">
          <el-form-item label="用户名" required>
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
          <el-form-item label="出生日期">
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
          <el-form-item label="省份">
            <el-input v-model="form.province" placeholder="请输入省份" />
          </el-form-item>
          <el-form-item label="城市">
            <el-input v-model="form.city" placeholder="请输入城市" />
          </el-form-item>
          <el-form-item label="地址">
            <el-input v-model="form.address" placeholder="请输入详细地址" />
          </el-form-item>
          <el-form-item label="邮编">
            <el-input v-model="form.zip" placeholder="请输入邮编" />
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
          <el-button v-if="dialogMode !== 'view'" type="primary" :loading="saving" @click="handleSave">确定</el-button>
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
