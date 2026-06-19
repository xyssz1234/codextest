<script setup>
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Plus,
  RefreshCcw,
  Search,
  Trash2,
  X
} from 'lucide-vue-next';

defineProps({
  rows: { type: Array, required: true },
  headers: { type: Array, required: true },
  sortableHeaders: { type: Array, required: true }
});
</script>

<template>
  <div class="table-panel">
    <div class="toolbar">
      <div class="batch-actions">
        <button class="primary"><Plus :size="16" />新增</button>
        <button class="danger"><Trash2 :size="16" />删除</button>
        <button class="warning"><Download :size="16" />导出</button>
      </div>
      <div class="table-tools">
        <button class="round primary" aria-label="搜索表格"><Search :size="17" /></button>
        <button class="round" aria-label="刷新表格"><RefreshCcw :size="16" /></button>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th v-for="head in headers" :key="head">
              <span>{{ head }}</span>
              <ChevronDown v-if="sortableHeaders.includes(head)" :size="13" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.username">
            <td><input type="checkbox" /></td>
            <td>{{ row.username }}</td>
            <td>{{ row.nickname }}</td>
            <td>{{ row.email }}</td>
            <td>{{ row.phone }}</td>
            <td>{{ row.gender }}</td>
            <td>{{ row.dept }}</td>
            <td>
              <div class="tag-select">
                <span v-for="role in row.roles" :key="role" class="tag">{{ role }} <X :size="12" /></span>
                <ChevronDown :size="14" />
              </div>
            </td>
            <td>
              <div class="tag-select">
                <span v-for="post in row.posts" :key="post" class="tag">
                  {{ post }}
                  <X v-if="!post.startsWith('+')" :size="12" />
                </span>
                <ChevronDown :size="14" />
              </div>
            </td>
            <td><span class="status">已启用</span></td>
            <td>{{ row.tenant }}</td>
            <td>{{ row.time }}</td>
            <td>
              <div class="row-actions">
                <button><Edit3 :size="14" />编辑</button>
                <button class="text-danger"><Trash2 :size="14" />删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <span>共 2 条</span>
      <button class="page-size">10条/页<ChevronDown :size="14" /></button>
      <button class="page-icon"><ChevronLeft :size="15" /></button>
      <button class="page active">1</button>
      <button class="page-icon"><ChevronRight :size="15" /></button>
      <span>前往</span>
      <input value="1" />
      <span>页</span>
    </div>
  </div>
</template>
