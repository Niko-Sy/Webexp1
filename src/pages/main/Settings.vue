<script setup>
import { ref } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { ElMessage } from 'element-plus'
import { Sunny, Moon, Bell, Lock } from '@element-plus/icons-vue'

const themeStore = useThemeStore()
const notifications = ref(true)
const autoSave = ref(true)

const handleSave = () => {
  ElMessage.success('设置已保存')
}
</script>

<template>
  <div class="animate-fade-in">
    <div class="glass-panel p-5 md:p-6">
      <h2 class="text-xl font-bold mb-5" :style="{ color: 'var(--text-primary)' }">系统设置</h2>

      <el-form label-position="top">
        <!-- Theme -->
        <div class="settings-group">
          <h3 class="section-title">
            <div class="soft-icon-box"><el-icon :size="16"><Sunny /></el-icon></div>
            主题设置
          </h3>
          <el-form-item label="界面风格">
            <div class="theme-segmented">
              <button
                class="theme-segmented__item"
                :class="{ 'is-active': themeStore.currentTheme === 'blue' }"
                @click="themeStore.setTheme('blue')"
              >
                <span class="theme-segmented__dot" style="background: #3b82f6;"></span>
                蓝色风格
              </button>
              <button
                class="theme-segmented__item"
                :class="{ 'is-active': themeStore.currentTheme === 'yellow' }"
                @click="themeStore.setTheme('yellow')"
              >
                <span class="theme-segmented__dot" style="background: #d97706;"></span>
                黄色风格
              </button>
            </div>
          </el-form-item>
        </div>

        <!-- Notifications -->
        <div class="settings-group">
          <h3 class="section-title">
            <div class="soft-icon-box"><el-icon :size="16"><Bell /></el-icon></div>
            通知设置
          </h3>
          <el-form-item label="消息通知">
            <el-switch v-model="notifications" active-text="开启" inactive-text="关闭" />
          </el-form-item>
        </div>

        <!-- Security -->
        <div class="settings-group">
          <h3 class="section-title">
            <div class="soft-icon-box"><el-icon :size="16"><Lock /></el-icon></div>
            安全设置
          </h3>
          <el-form-item label="自动保存">
            <el-switch v-model="autoSave" active-text="开启" inactive-text="关闭" />
          </el-form-item>
        </div>

        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.settings-group {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--divider-color);
}

.settings-group:last-of-type {
  margin-bottom: 16px;
  padding-bottom: 0;
  border-bottom: none;
}

.theme-segmented {
  display: inline-flex;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
}

.theme-segmented__item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-segmented__item:hover {
  color: var(--text-primary);
}

.theme-segmented__item.is-active {
  background: var(--card-bg);
  color: var(--text-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.theme-segmented__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>
