import { createRouter, createWebHashHistory } from 'vue-router';
import UserPage from '../components/UserPage.vue';
import BlankPage from '../components/BlankPage.vue';

const routes = [
  { path: '/', redirect: '/user' },
  { path: '/home', component: BlankPage, meta: { label: '系统首页' } },
  { path: '/workspace', component: BlankPage, meta: { label: '工作台' } },
  { path: '/user', component: UserPage, meta: { label: '用户管理' } },
  { path: '/role', component: BlankPage, meta: { label: '角色管理' } },
  { path: '/menu', component: BlankPage, meta: { label: '菜单管理' } },
  { path: '/dept', component: BlankPage, meta: { label: '部门管理' } },
  { path: '/post', component: BlankPage, meta: { label: '岗位管理' } },
  { path: '/api', component: BlankPage, meta: { label: 'Api管理' } },
  { path: '/system', component: BlankPage, meta: { label: '系统管理' } },
  { path: '/log', component: BlankPage, meta: { label: '日志管理' } },
  { path: '/message', component: BlankPage, meta: { label: '消息服务' } },
  { path: '/online', component: BlankPage, meta: { label: '在线用户' } },
  { path: '/monitor', component: BlankPage, meta: { label: '服务监控' } }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
