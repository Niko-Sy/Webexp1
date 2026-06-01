<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus, Edit, Delete, View } from '@element-plus/icons-vue'
import { mockUsers } from '@/data/mockUsers'

const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

const filteredUsers = computed(() => {
  return mockUsers.filter(user =>
    user.username.includes(searchQuery.value) ||
    user.email.includes(searchQuery.value)
  )
})

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredUsers.value.slice(start, end)
})

const totalUsers = computed(() => filteredUsers.value.length)

const handlePageChange = (page) => {
  currentPage.value = page
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

const getStatusType = (status) => {
  const statusMap = { '正常': 'success', '禁用': 'info', '待审核': 'warning' }
  return statusMap[status] || 'info'
}

const handleView = (row) => ElMessage.info(`查看用户：${row.username}`)
const handleEdit = (row) => ElMessage.info(`编辑用户：${row.username}`)

const handleDelete = (row) => {
  ElMessageBox.confirm(`确定要删除用户 ${row.username} 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功（静态演示）')
  }).catch(() => {})
}

const handleAdd = () => ElMessage.info('新增用户（静态演示）')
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
            placeholder="搜索用户名或邮箱"
            clearable
            class="w-full sm:w-72"
          />
          <el-button type="primary" :icon="Plus" @click="handleAdd">
            新增用户
          </el-button>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <el-table
          :data="paginatedUsers"
          stripe
          style="width: 100%"
          class="user-table"
        >
          <el-table-column prop="id" label="编号" width="80"  />
          <el-table-column prop="username" label="用户名" width="120" />
          <el-table-column prop="email" label="邮箱" min-width="200" />
          <el-table-column prop="gender" label="性别" width="80" />
          <el-table-column prop="birthday" label="出生年月" width="120" />
          <el-table-column prop="role" label="角色" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)" effect="light">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="注册时间" width="120" />
          <el-table-column label="操作" width="256" fixed="right">
            <template #default="{ row }">
              <div class="flex items-center gap-2">
                <el-button type="primary" size="small" :icon="View" @click="handleView(row)">查看</el-button>
                <el-button type="warning" size="small" :icon="Edit" @click="handleEdit(row)">编辑</el-button>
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
</style>
