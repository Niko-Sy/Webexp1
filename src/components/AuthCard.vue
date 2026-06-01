<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  wide: {
    type: Boolean,
    default: false
  },
  login: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <div class="auth-page">
    <div
      class="auth-card"
      :class="{
        'auth-card--wide': wide,
        'auth-card--login': login
      }"
    >
      <template v-if="login">
        <slot />
      </template>
      <template v-else>
        <div class="text-center mb-6">
          <h1 v-if="title" class="text-2xl font-bold mb-1">{{ title }}</h1>
          <p v-if="subtitle" class="text-sm" :style="{ color: 'var(--text-muted)' }">{{ subtitle }}</p>
        </div>
        <slot />
      </template>
    </div>
  </div>
</template>
