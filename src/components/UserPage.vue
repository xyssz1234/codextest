<script setup>
import { ref } from 'vue';
import FilterPanel from './FilterPanel.vue';
import DataTable from './DataTable.vue';

const filters = [
  { label: '部门', type: 'select', placeholder: '请选择' },
  { label: '用户名', type: 'input', placeholder: '请输入' },
  { label: '昵称', type: 'input', placeholder: '请输入' },
  { label: '状态', type: 'select', placeholder: '请选择' },
  { label: '租户', type: 'select', placeholder: '请选择' }
];

const rows = ref([
  {
    username: 'guest',
    nickname: 'Mr.哇',
    email: 'guest@gmail.com',
    phone: '13888888889',
    gender: '男',
    dept: '研发部',
    roles: ['游客'],
    posts: ['软件测试'],
    tenant: '测试租户1',
    time: '2026-01-20 14:38:09'
  },
  {
    username: 'apevolo',
    nickname: 'Mr.哇',
    email: 'apevolo@gmail.com',
    phone: '13688888888',
    gender: '男',
    dept: '研发部',
    roles: ['内置管理员'],
    posts: ['全栈开发', '+1'],
    tenant: '测试租户1',
    time: '2026-01-20 14:38:09'
  }
]);

const tableHeaders = ['用户名', '用户昵称', '邮箱', '电话', '性别', '部门', '角色', '岗位', '状态', '租户', '创建时间', '操作'];
const sortableHeaders = ['用户名', '用户昵称', '邮箱', '电话', '创建时间'];
</script>

<template>
  <FilterPanel :filters="filters" />
  <DataTable :rows="rows" :headers="tableHeaders" :sortableHeaders="sortableHeaders" />
</template>
