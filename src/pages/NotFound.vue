<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/login')
}
</script>

<template>
  <div class="page-shell min-h-screen flex items-center justify-center">
    <div class="glass-panel p-8 md:p-12 text-center max-w-md mx-4">
      <h1 class="text-8xl font-bold" :style="{ color: 'var(--theme-primary)', opacity: 0.3 }">404</h1>
      <h2 class="text-xl font-semibold mt-3" :style="{ color: 'var(--text-primary)' }">页面不存在</h2>
      <p class="text-sm mt-2" :style="{ color: 'var(--text-muted)' }">抱歉，您访问的页面不存在或已被移除</p>
      <el-button type="primary" class="mt-6" @click="goHome">
        返回首页
      </el-button>
    </div>
  </div>
</template>
