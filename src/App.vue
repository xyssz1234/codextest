<script setup>
import { computed, ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import {
  Building2,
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
import AppSidebar from './components/AppSidebar.vue';
import AppTopbar from './components/AppTopbar.vue';
import AppTabbar from './components/AppTabbar.vue';

const router = useRouter();
const route = useRoute();

const menuGroups = ref([
  { key: 'home', label: '系统首页', icon: Home, route: '/home' },
  { key: 'workspace', label: '工作台', icon: CircleGauge, route: '/workspace' },
  {
    key: 'permission',
    label: '权限管理',
    icon: ShieldCheck,
    open: true,
    children: [
      { key: 'user', label: '用户管理', icon: UsersRound, route: '/user' },
      { key: 'role', label: '角色管理', icon: FileText, route: '/role' },
      { key: 'menu', label: '菜单管理', icon: Grid2X2, route: '/menu' },
      { key: 'dept', label: '部门管理', icon: Building2, route: '/dept' },
      { key: 'post', label: '岗位管理', icon: LockKeyhole, route: '/post' },
      { key: 'api', label: 'Api管理', icon: Mail, route: '/api' }
    ]
  },
  { key: 'system', label: '系统管理', icon: Settings, route: '/system', open: false, children: [] },
  { key: 'log', label: '日志管理', icon: FileText, route: '/log', open: false, children: [] },
  { key: 'message', label: '消息服务', icon: Mail, route: '/message', open: false, children: [] },
  { key: 'online', label: '在线用户', icon: UserRound, route: '/online' },
  { key: 'monitor', label: '服务监控', icon: Laptop, route: '/monitor' }
]);

const openedTabs = ref(['/user']);

const flatMenus = computed(() =>
  menuGroups.value.flatMap((item) => [
    item,
    ...(item.children ?? []).map((child) => ({ ...child, parent: item }))
  ])
);

const activeMenu = computed(
  () => flatMenus.value.find((item) => item.route === route.path) ?? flatMenus.value[0]
);
const activeParent = computed(() => activeMenu.value.parent ?? activeMenu.value);

const tabMenus = computed(() =>
  openedTabs.value.map((path) => flatMenus.value.find((item) => item.route === path)).filter(Boolean)
);

watch(
  () => route.path,
  (path) => {
    if (!openedTabs.value.includes(path)) {
      openedTabs.value.push(path);
    }
  },
  { immediate: true }
);

function navigateTo(menuRoute) {
  router.push(menuRoute);
}

function selectTopMenu(item) {
  if (item.children?.length) {
    item.open = !item.open;
    const firstChild = item.children[0];
    if (firstChild) navigateTo(firstChild.route);
    return;
  }
  if (item.route) navigateTo(item.route);
}

function selectChildMenu(_parent, child) {
  _parent.open = true;
  navigateTo(child.route);
}

function closeTab(tabPath) {
  if (openedTabs.value.length === 1) return;
  const closingIndex = openedTabs.value.indexOf(tabPath);
  openedTabs.value = openedTabs.value.filter((p) => p !== tabPath);
  if (route.path === tabPath) {
    const nextIndex = Math.min(closingIndex, openedTabs.value.length - 1);
    router.push(openedTabs.value[nextIndex]);
  }
}
</script>

<template>
  <div class="admin-shell">
    <AppSidebar
      :menuGroups="menuGroups"
      :activeKey="activeMenu.key"
      @select-top-menu="selectTopMenu"
      @select-child-menu="selectChildMenu"
    />

    <main class="main-area">
      <AppTopbar :activeMenu="activeMenu" :activeParent="activeParent" />

      <AppTabbar
        :tabs="tabMenus"
        :activeKey="activeMenu.key"
        @select-tab="(key) => router.push(flatMenus.find((m) => m.key === key)?.route)"
        @close-tab="(key) => closeTab(flatMenus.find((m) => m.key === key)?.route)"
      />

      <section class="content">
        <router-view />
      </section>

      <footer>Powered by <strong>Ape-Volo-Admin</strong> Copyright <strong>xianhc</strong></footer>
    </main>
  </div>
</template>
