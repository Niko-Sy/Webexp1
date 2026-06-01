<script setup>
import { ref } from 'vue'
import UserProfileCard from '@/components/UserProfileCard.vue'

const currentDate = ref(new Date())

const handlePrev = () => {
  const d = new Date(currentDate.value)
  d.setMonth(d.getMonth() - 1)
  currentDate.value = d
}

const handleNext = () => {
  const d = new Date(currentDate.value)
  d.setMonth(d.getMonth() + 1)
  currentDate.value = d
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 animate-fade-in">
    <!-- Left: User Profile Card -->
    <UserProfileCard />

    <!-- Right: Calendar -->
    <div class="glass-panel p-5">
      <el-calendar v-model="currentDate" class="rounded-xl overflow-hidden">
        <template #header="{ date }">
          <div class="flex items-center justify-between w-full">
            <h3 class="section-title" style="margin-bottom: 0;">{{ date }}</h3>
            <div class="flex items-center gap-1">
              <el-button class="w-16" size="small" @click="handlePrev">上一月</el-button>
              <el-button class="w-12" type="primary" size="small" @click="currentDate = new Date()">今天</el-button>
              <el-button class="w-16" size="small" @click="handleNext">下一月</el-button>
            </div>
          </div>
        </template>
      </el-calendar>
    </div>
  </div>
</template>

<style scoped>
:deep(.el-calendar) {
  --el-calendar-border: var(--divider-color);
  border: 1px solid var(--divider-color);
  border-radius: 12px;
  padding: 16px;
  background: transparent;
}

:deep(.el-calendar-table) {
  border-radius: 12px;
}

:deep(.el-calendar-day) {
  border-radius: 8px;
  transition: background 0.2s ease;
}

:deep(.el-calendar-day:hover) {
  background: var(--theme-primary-soft);
}

:deep(.el-calendar-table td.is-today .el-calendar-day) {
  background: var(--theme-primary-soft);
  color: var(--theme-primary);
  font-weight: 600;
}

:deep(.el-calendar-table .el-calendar-day__content) {
  border-radius: 8px;
}

:deep(.el-calendar__header) {
  padding: 12px 0;
}

:deep(.el-calendar__title) {
  color: var(--text-primary) !important;
  font-weight: 600;
}
</style>
