<script setup>
import { CalendarClock, ChevronDown, RefreshCcw, Search } from 'lucide-vue-next';

defineProps({
  filters: { type: Array, required: true }
});
</script>

<template>
  <div class="filter-panel">
    <div class="filter-grid">
      <label v-for="filter in filters" :key="filter.label" class="field">
        <span>{{ filter.label }}</span>
        <div class="control">
          <input v-if="filter.type === 'input'" :placeholder="filter.placeholder" />
          <template v-else>
            <input :placeholder="filter.placeholder" readonly />
            <ChevronDown :size="15" />
          </template>
        </div>
      </label>

      <label class="field date-range">
        <span>创建时间</span>
        <div class="date-controls">
          <div class="control">
            <CalendarClock :size="15" />
            <input placeholder="开始时间" readonly />
          </div>
          <span class="range-line"></span>
          <div class="control">
            <CalendarClock :size="15" />
            <input placeholder="结束时间" readonly />
          </div>
        </div>
      </label>
    </div>

    <div class="filter-actions">
      <button class="primary"><Search :size="16" />搜索</button>
      <button><RefreshCcw :size="15" />重置</button>
    </div>
  </div>
</template>
