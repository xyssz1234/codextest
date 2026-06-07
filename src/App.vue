<script setup>
import { computed, ref } from 'vue';
import {
  Building2,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  CircleGauge,
  Download,
  Edit3,
  FileText,
  Grid2X2,
  Home,
  Laptop,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  Menu,
  Moon,
  Plus,
  RefreshCcw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  UserRound,
  UsersRound,
  X
} from 'lucide-vue-next';

const menuGroups = ref([
  { key: 'home', label: '系统官网', icon: Home },
  { key: 'workspace', label: '工作台', icon: CircleGauge },
  {
    key: 'permission',
    label: '权限管理',
    icon: ShieldCheck,
    open: true,
    children: [
      { key: 'user', label: '用户管理', icon: UsersRound },
      { key: 'role', label: '角色管理', icon: FileText },
      { key: 'menu', label: '菜单管理', icon: Grid2X2 },
      { key: 'dept', label: '部门管理', icon: Building2 },
      { key: 'post', label: '岗位管理', icon: LockKeyhole },
      { key: 'api', label: 'Api管理', icon: Mail }
    ]
  },
  { key: 'system', label: '系统管理', icon: Settings, open: false, children: [] },
  { key: 'log', label: '日志管理', icon: FileText, open: false, children: [] },
  { key: 'message', label: '消息服务', icon: Mail, open: false, children: [] },
  { key: 'online', label: '在线用户', icon: UserRound },
  { key: 'monitor', label: '服务监控', icon: Laptop }
]);

const activeKey = ref('user');
const openedTabs = ref(['user']);

const flatMenus = computed(() => {
  return menuGroups.value.flatMap((item) => [item, ...(item.children ?? []).map((child) => ({ ...child, parent: item }))]);
});

const activeMenu = computed(() => flatMenus.value.find((item) => item.key === activeKey.value) ?? flatMenus.value[0]);
const activeParent = computed(() => activeMenu.value.parent ?? activeMenu.value);
const tabMenus = computed(() => openedTabs.value.map((key) => flatMenus.value.find((item) => item.key === key)).filter(Boolean));
const isUserPage = computed(() => activeKey.value === 'user');

function openMenu(key) {
  if (!openedTabs.value.includes(key)) {
    openedTabs.value.push(key);
  }
  activeKey.value = key;
}

function selectTopMenu(item) {
  if (item.children?.length) {
    item.open = !item.open;
    const firstChild = item.children[0];
    if (firstChild) {
      openMenu(firstChild.key);
    }
    return;
  }

  openMenu(item.key);
}

function selectChildMenu(parent, child) {
  parent.open = true;
  openMenu(child.key);
}

function closeTab(key, event) {
  event.stopPropagation();

  if (openedTabs.value.length === 1) {
    return;
  }

  const closingIndex = openedTabs.value.indexOf(key);
  openedTabs.value = openedTabs.value.filter((tabKey) => tabKey !== key);

  if (activeKey.value !== key) {
    return;
  }

  const nextIndex = Math.min(closingIndex, openedTabs.value.length - 1);
  activeKey.value = openedTabs.value[nextIndex];
}

function isParentActive(item) {
  return item.key === activeKey.value || item.children?.some((child) => child.key === activeKey.value);
}

const filters = [
  { label: '部门', type: 'select', placeholder: '请选择' },
  { label: '用户名', type: 'input', placeholder: '请输入' },
  { label: '昵称', type: 'input', placeholder: '请输入' },
  { label: '状态', type: 'select', placeholder: '请选择' },
  { label: '租户', type: 'select', placeholder: '请选择' }
];

const rows = [
  {
    username: 'guest',
    nickname: 'Mr.洗',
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
    nickname: 'Mr.洗',
    email: 'apevolo@gmail.com',
    phone: '13688888888',
    gender: '男',
    dept: '研发部',
    roles: ['内置管理员'],
    posts: ['全栈开发', '+1'],
    tenant: '测试租户1',
    time: '2026-01-20 14:38:09'
  }
];

const tableHeaders = ['用户名', '用户昵称', '邮箱', '电话', '性别', '部门', '角色', '岗位', '状态', '租户', '创建时间', '操作'];
const sortableHeaders = ['用户名', '用户昵称', '邮箱', '电话', '创建时间'];
</script>

<template>
  <div class="admin-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">
          <ShieldCheck :size="24" />
        </div>
        <span>Ape-Volo-Admin</span>
      </div>

      <nav class="side-nav">
        <template v-for="item in menuGroups" :key="item.key">
          <button class="nav-item" :class="{ active: isParentActive(item) }" type="button" @click="selectTopMenu(item)">
            <component :is="item.icon" :size="18" />
            <span>{{ item.label }}</span>
            <ChevronDown v-if="item.children" class="nav-caret" :class="{ open: item.open }" :size="14" />
          </button>

          <div v-if="item.children && item.open" class="nav-children">
            <button
              v-for="child in item.children"
              :key="child.key"
              class="nav-child"
              :class="{ active: activeKey === child.key }"
              type="button"
              @click="selectChildMenu(item, child)"
            >
              <component :is="child.icon" :size="17" />
              <span>{{ child.label }}</span>
            </button>
          </div>
        </template>
      </nav>

      <button class="collapse-btn" aria-label="收起侧边栏">
        <ChevronsLeft :size="18" />
      </button>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumb">
          <Menu :size="18" />
          <span>{{ activeParent.label }}</span>
          <template v-if="activeMenu.parent">
            <span>/</span>
            <strong>{{ activeMenu.label }}</strong>
          </template>
        </div>

        <div class="top-actions">
          <label class="global-search">
            <Search :size="16" />
            <input placeholder="搜索" />
            <kbd>Ctrl K</kbd>
          </label>
          <button aria-label="系统设置"><Settings :size="17" /></button>
          <button aria-label="全屏"><LayoutDashboard :size="17" /></button>
          <button aria-label="刷新"><RefreshCcw :size="17" /></button>
          <button aria-label="暗色模式"><Moon :size="17" /></button>
          <div class="profile">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80" alt="用户头像" />
            <span>Mr.洗</span>
            <ChevronDown :size="14" />
          </div>
        </div>
      </header>

      <section class="tabbar">
        <button
          v-for="tab in tabMenus"
          :key="tab.key"
          class="tab"
          :class="{ active: activeKey === tab.key }"
          type="button"
          @click="activeKey = tab.key"
        >
          <component :is="tab.icon" :size="15" />
          {{ tab.label }}
          <X class="tab-close" :size="14" @click="closeTab(tab.key, $event)" />
        </button>
      </section>

      <section class="content">
        <template v-if="isUserPage">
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
                    <th v-for="head in tableHeaders" :key="head">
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
              <button class="page-size">10条/页 <ChevronDown :size="14" /></button>
              <button class="page-icon"><ChevronLeft :size="15" /></button>
              <button class="page active">1</button>
              <button class="page-icon"><ChevronRight :size="15" /></button>
              <span>前往</span>
              <input value="1" />
              <span>页</span>
            </div>
          </div>
        </template>

        <div v-else class="blank-page"></div>
      </section>

      <footer>Powered by <strong>Ape-Volo-Admin</strong> Copyright <strong>xianhc</strong></footer>
    </main>
  </div>
</template>
