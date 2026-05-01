/* =============================================
   layout.js — Sidebar + Topbar injection
   ============================================= */

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',        icon: 'fa-th-large',       href: 'index.html',      section: 'Overview' },
  { id: 'income',    label: 'Income & EMI',      icon: 'fa-dollar-sign',    href: 'income.html',     section: 'Finance' },
  { id: 'expenses',  label: 'Monthly Expenses',  icon: 'fa-receipt',        href: 'expenses.html',   section: null },
  { id: 'wants',     label: 'Monthly Wants',     icon: 'fa-shopping-cart',  href: 'wants.html',      section: null },
  { id: 'budget',    label: 'Budget (50-40-10)', icon: 'fa-chart-pie',      href: 'budget.html',     section: 'Planning' },
  { id: 'savings',   label: 'Savings Goal',      icon: 'fa-piggy-bank',     href: 'savings.html',    section: null },
  { id: 'debt',      label: 'Debt Manager',      icon: 'fa-university',     href: 'debt.html',       section: null },
  { id: 'paylater',  label: 'Pay Later',         icon: 'fa-clock',          href: 'paylater.html',   section: 'Tools' },
  { id: 'statements',label: 'Statements',        icon: 'fa-file-upload',    href: 'statements.html', section: null },
];

const PAGE_TITLES = {
  dashboard:  'Dashboard',
  income:     'Income & EMI',
  expenses:   'Monthly Expenses',
  wants:      'Monthly Wants',
  budget:     'Budget (50-40-10)',
  savings:    'Savings Goal',
  debt:       'Debt Manager',
  paylater:   'Pay Later',
  statements: 'Statements',
};

function initLayout(activePage) {
  if (!requireAuth()) return;

  const user = getCurrentUser();
  const d    = getAppData();

  // ---- Build Sidebar ----
  let navHTML = '';
  let lastSection = '';
  for (const item of NAV_ITEMS) {
    if (item.section && item.section !== lastSection) {
      navHTML += `<div class="nav-section">${item.section}</div>`;
      lastSection = item.section;
    }
    const pendingCount = (d.payLaterItems || []).filter(p => !p.paid).length;
    const badge = (item.id === 'paylater' && pendingCount > 0)
      ? `<span class="nav-badge">${pendingCount}</span>` : '';
    navHTML += `
      <a class="nav-link ${item.id === activePage ? 'active' : ''}" href="${item.href}">
        <i class="fas ${item.icon}"></i>
        <span>${item.label}</span>
        ${badge}
      </a>`;
  }

  const sidebarHTML = `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon"><i class="fas fa-wallet"></i></div>
        <div class="brand-text">
          <div class="brand-name">FinTrack</div>
          <div class="brand-sub">Smart Expense Tracker</div>
        </div>
      </div>
      <div class="sidebar-user">
        <div class="user-avatar" id="sidebarAvatar">${user.name.charAt(0).toUpperCase()}</div>
        <div class="user-info">
          <div class="user-name">${user.name}</div>
          <div class="user-email">${user.email}</div>
        </div>
      </div>
      <nav class="sidebar-nav">${navHTML}</nav>
      <div class="sidebar-footer">
        <div class="mood-status" id="moodStatus">
          <span class="mood-dot" id="moodDot"></span>
          <span id="moodText">Checking...</span>
        </div>
        <button class="sidebar-logout" onclick="handleLogout()">
          <i class="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </aside>
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>`;

  // ---- Build Topbar ----
  const topbarHTML = `
    <div class="topbar">
      <div class="topbar-left">
        <button class="hamburger" onclick="toggleSidebar()"><i class="fas fa-bars"></i></button>
        <span class="page-title">${PAGE_TITLES[activePage] || ''}</span>
      </div>
      <div class="topbar-right">
        <div class="mood-pill" id="moodPill">
          <i class="fas fa-circle-notch fa-spin" id="moodIcon"></i>
          <span id="moodLabel">Loading</span>
        </div>
        <button class="notif-btn" onclick="showNotifToast()" title="Notifications">
          <i class="fas fa-bell"></i>
          <span class="notif-dot" id="notifDot"></span>
        </button>
        <button class="btn btn-ghost" onclick="handleLogout()"><i class="fas fa-sign-out-alt"></i> Logout</button>
      </div>
    </div>`;

  // ---- Toast container ----
  document.body.insertAdjacentHTML('afterbegin', `<div id="toast-wrap"></div>`);

  // ---- Inject into shell ----
  const shell = document.getElementById('appShell');
  const mainWrap = document.getElementById('mainWrap');
  if (shell) {
    shell.insertAdjacentHTML('afterbegin', sidebarHTML);
  }
  if (mainWrap) {
    mainWrap.insertAdjacentHTML('afterbegin', topbarHTML);
  }

  // Run mood check
  checkMood();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

function showNotifToast() {
  const d = getAppData();
  const pending = (d.payLaterItems || []).filter(p => !p.paid);
  if (pending.length > 0) {
    showToast(`<strong>${pending.length}</strong> pending payment(s) scheduled`, 'info');
  } else {
    showToast('No new notifications', 'info');
  }
}
