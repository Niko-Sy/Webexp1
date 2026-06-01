<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'

const userStore = useUserStore()
const router = useRouter()
const sidebarOpen = ref(false)
const sidebarCollapsed = ref(false)

if (!userStore.isLoggedIn) {
  router.push('/login')
}

const toggleSidebar = () => {
  if (window.innerWidth >= 1024) {
    sidebarCollapsed.value = !sidebarCollapsed.value
  } else {
    sidebarOpen.value = !sidebarOpen.value
  }
}

const closeSidebar = () => {
  sidebarOpen.value = false
}
</script>

<template>
  <div class="page-shell h-screen flex flex-col overflow-hidden">
    <AppHeader @toggle-sidebar="toggleSidebar" />

    <div class="flex flex-1 overflow-hidden relative">
      <!-- Mobile Overlay -->
      <transition name="fade">
        <div
          v-if="sidebarOpen"
          class="fixed inset-0 z-30 bg-black/30 lg:hidden"
          @click="closeSidebar"
        />
      </transition>

      <!-- Sidebar -->
      <aside
        class="flex-shrink-0 overflow-y-auto transition-all duration-300 z-40 fixed inset-y-0 left-0 lg:relative lg:inset-auto lg:z-auto"
        :style="{ width: sidebarCollapsed ? '0px' : 'var(--sidebar-width)', minWidth: sidebarCollapsed ? '0px' : 'var(--sidebar-width)' }"
        :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
      >
        <AppSidebar @navigate="closeSidebar" />
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto p-5 md:p-8">
        <div class="max-w-[1400px] mx-auto">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </main>
    </div>
  </div>
</template>
