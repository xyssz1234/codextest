<script setup>
import { X } from 'lucide-vue-next';

defineProps({
  tabs: { type: Array, required: true },
  activeKey: { type: String, required: true }
});

const emit = defineEmits(['select-tab', 'close-tab']);
</script>

<template>
  <nav class="tabbar" v-if="tabs.length">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="tab"
      :class="{ active: tab.key === activeKey }"
      @click="emit('select-tab', tab.key)"
    >
      <component :is="tab.icon" :size="16" />
      <span>{{ tab.label }}</span>
      <button
        class="tab-close"
        @click="emit('close-tab', tab.key, $event)"
      >
        <X :size="14" />
      </button>
    </button>
  </nav>
</template>
