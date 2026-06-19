<script setup>
import { ChevronLeft, Download, Mail, Menu, Moon, Search, Settings } from 'lucide-vue-next';

defineProps({
  activeMenu: { type: Object, required: true },
  activeParent: { type: Object, required: true }
});
</script>

<template>
  <header class="topbar">
    <div class="breadcrumb">
      <ChevronLeft :size="16" />
      <strong>{{ activeParent.label }}</strong>
      <span>/</span>
      <span>{{ activeMenu.label }}</span>
    </div>

    <div class="top-actions">
      <div class="global-search">
        <Search :size="17" />
        <input placeholder="搜索" />
        <kbd>Ctrl+K</kbd>
      </div>

      <button aria-label="菜单">
        <Menu :size="20" />
      </button>

      <button aria-label="深色模式">
        <Moon :size="20" />
      </button>

      <button aria-label="导出">
        <Download :size="20" />
      </button>

      <button aria-label="系统设置">
        <Settings :size="20" />
      </button>

      <div class="profile">
        <img src="https://avatars.githubusercontent.com/u/1?v=4" alt="头像" />
        <span>管理员</span>
      </div>
    </div>
  </header>
</template>
