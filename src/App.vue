<script setup>
import { useThemeStore } from '@/stores/theme'

// Initialize theme
const themeStore = useThemeStore()
</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="page" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style scoped>
</style>
