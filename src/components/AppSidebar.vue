<script setup>
import {
  Building2,
  ChevronDown,
  ChevronsLeft,
  CircleGauge,
  FileText,
  Grid2X2,
  Home,
  Laptop,
  LockKeyhole,
  Mail,
  Settings,
  ShieldCheck,
  UserRound,
  UsersRound
} from 'lucide-vue-next';

defineProps({
  menuGroups: { type: Array, required: true },
  activeKey: { type: String, required: true }
});

const emit = defineEmits(['select-top-menu', 'select-child-menu']);
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">
        <ShieldCheck :size="24" />
      </div>
      <span>Ape-Volo-Admin</span>
    </div>

    <nav class="side-nav">
      <template v-for="item in menuGroups" :key="item.key">
        <button
          class="nav-item"
          :class="{ active: item.key === activeKey || item.children?.some((child) => child.key === activeKey) }"
          @click="emit('select-top-menu', item)"
        >
          <component :is="item.icon" :size="18" />
          <span>{{ item.label }}</span>
          <ChevronDown
            v-if="item.children?.length"
            :size="16"
            class="nav-caret"
            :class="{ open: item.open }"
          />
        </button>

        <div v-if="item.children?.length && item.open" class="nav-children">
          <button
            v-for="child in item.children"
            :key="child.key"
            class="nav-child"
            :class="{ active: child.key === activeKey }"
            @click="emit('select-child-menu', item, child)"
          >
            <component :is="child.icon" :size="16" />
            <span>{{ child.label }}</span>
          </button>
        </div>
      </template>
    </nav>

    <button class="collapse-btn" aria-label="收起侧边栏">
      <ChevronsLeft :size="20" />
    </button>
  </aside>
</template>
