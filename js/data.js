/* =============================================
   data.js — Shared data utilities
   ============================================= */

/** Get current logged-in user from localStorage */
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('set_currentUser') || 'null');
}

/** Load app data for current user */
function getAppData() {
  const user = getCurrentUser();
  if (!user) return {};
  const raw = localStorage.getItem('set_data_' + user.email);
  return raw ? JSON.parse(raw) : {};
}

/** Save app data for current user */
function saveAppData(data) {
  const user = getCurrentUser();
  if (!user) return;
  localStorage.setItem('set_data_' + user.email, JSON.stringify(data));
}

/** Get numeric value from input element */
function getVal(id) {
  const el = document.getElementById(id);
  return el ? (parseFloat(el.value) || 0) : 0;
}

/** Format number as Indian Rupees */
function fmt(n) {
  return '₹' + Math.round(n || 0).toLocaleString('en-IN');
}

/** Redirect to login if not authenticated */
function requireAuth() {
  if (!getCurrentUser()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

/** ---- Toast Notifications ---- */
function showToast(msg, type = 'info') {
  let wrap = document.getElementById('toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast t-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${msg}`;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut .4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/** ---- Calculation Helpers ---- */
function calcTotalIncome(d) {
  return (d.fixedIncome || 0) + (d.variableIncome || 0);
}
function calcTotalExpenses(d) {
  const fixed = ['exp_rent','exp_utilities','exp_internet','exp_insurance',
    'exp_medical','exp_education','exp_grocery','exp_emergency',
    'exp_transport','exp_vehicle','exp_grooming'].reduce((s,k)=>s+(d[k]||0), 0);
  const emi   = (d.emiAmount || 0) + (d.personalLoan || 0);
  return fixed + emi;
}
function calcTotalWants(d) {
  return ['want_shopping','want_entertainment','want_travel',
    'want_membership','want_personalcare'].reduce((s,k)=>s+(d[k]||0), 0);
}
function calcNetSavings(d) {
  return Math.max(0, calcTotalIncome(d) - calcTotalExpenses(d) - calcTotalWants(d));
}

/** ---- Category keyword detection ---- */
const CATEGORY_KEYWORDS = {
  'Grocery':       ['grocery','groceries','supermarket','vegetables','milk','rice','dmart','bigbasket','zepto'],
  'Entertainment': ['netflix','amazon prime','disney','spotify','movie','cinema','hotstar','prime video'],
  'Transport':     ['petrol','diesel','fuel','uber','ola','auto','bus','metro','train','cab','rapido'],
  'Medical':       ['medicine','hospital','clinic','doctor','pharmacy','health','chemist','apollo','medplus'],
  'Grooming':      ['salon','haircut','barber','spa','massage','beauty','parlour','nykaa'],
  'Shopping':      ['amazon','flipkart','myntra','zara','h&m','mall','clothes','shoes','electronics'],
  'Membership':    ['gym','membership','subscription','annual plan','premium','yearly'],
  'Travel':        ['flight','hotel','booking','airbnb','trip','vacation','holiday','mmt','cleartrip'],
  'Utilities':     ['electricity','gas','water','broadband','internet','wifi','bill','recharge'],
  'Food':          ['zomato','swiggy','restaurant','cafe','dining','lunch','dinner','pizza','biryani']
};

function detectCategory(desc) {
  const lower = desc.toLowerCase();
  for (const [cat, keys] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keys.some(k => lower.includes(k))) return cat;
  }
  return 'Other';
}
