<script setup>
import { useThemeStore } from '@/stores/theme'
import { Sunny, Moon } from '@element-plus/icons-vue'

const themeStore = useThemeStore()
</script>

<template>
  <el-dropdown trigger="click" @command="themeStore.setTheme">
    <el-button :icon="themeStore.currentTheme === 'blue' ? Sunny : Moon" circle class="w-7! h-7! min-w-7! rounded-full! p-0! shadow-none!" />
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="blue">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded-full bg-blue-500"></div>
            <span>蓝色风格</span>
          </div>
        </el-dropdown-item>
        <el-dropdown-item command="yellow">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 rounded-full bg-yellow-500"></div>
            <span>黄色风格</span>
          </div>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>
