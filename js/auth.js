/* =============================================
   auth.js — Authentication module
   ============================================= */

function handleLogin() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  let valid = true;

  // Validate
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('loginEmailErr').classList.add('show'); valid = false;
  } else { document.getElementById('loginEmailErr').classList.remove('show'); }

  if (!password || password.length < 6) {
    document.getElementById('loginPassErr').classList.add('show'); valid = false;
  } else { document.getElementById('loginPassErr').classList.remove('show'); }

  if (!valid) return;

  const users = JSON.parse(localStorage.getItem('set_users') || '[]');
  const user  = users.find(u => u.email === email && u.password === password);

  if (!user) {
    const err = document.getElementById('loginGenErr');
    err.textContent = 'Invalid email or password. Please try again.';
    err.classList.add('show');
    return;
  }
  document.getElementById('loginGenErr').classList.remove('show');

  localStorage.setItem('set_currentUser', JSON.stringify(user));
  // Simulate email notification
  console.log(`[Email Notification] Welcome back, ${user.name}! Logged in at ${new Date().toLocaleString()}`);
  window.location.href = 'index.html';
}

function handleSignup() {
  const name     = document.getElementById('signupName').value.trim();
  const email    = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  let valid = true;

  if (!name)                                         { document.getElementById('signupNameErr').classList.add('show');  valid = false; }
  else                                               { document.getElementById('signupNameErr').classList.remove('show'); }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('signupEmailErr').classList.add('show'); valid = false; }
  else                                               { document.getElementById('signupEmailErr').classList.remove('show'); }
  if (!password || password.length < 6)             { document.getElementById('signupPassErr').classList.add('show');  valid = false; }
  else                                               { document.getElementById('signupPassErr').classList.remove('show'); }

  if (!valid) return;

  const users = JSON.parse(localStorage.getItem('set_users') || '[]');
  if (users.find(u => u.email === email)) {
    const err = document.getElementById('signupGenErr');
    err.textContent = 'This email is already registered. Please sign in.';
    err.classList.add('show');
    return;
  }
  document.getElementById('signupGenErr').classList.remove('show');

  const user = { name, email, password, createdAt: new Date().toISOString() };
  users.push(user);
  localStorage.setItem('set_users', JSON.stringify(users));
  localStorage.setItem('set_currentUser', JSON.stringify(user));
  console.log(`[Email Notification] Welcome to FinTrack, ${name}! Your account has been created.`);
  window.location.href = 'index.html';
}

function demoLogin() {
  const users = JSON.parse(localStorage.getItem('set_users') || '[]');
  let demo = users.find(u => u.email === 'demo@fintrack.com');
  if (!demo) {
    demo = { name: 'Demo User', email: 'demo@fintrack.com', password: 'demo123', createdAt: new Date().toISOString() };
    users.push(demo);
    localStorage.setItem('set_users', JSON.stringify(users));
  }
  // Seed demo data if not already set
  const key = 'set_data_demo@fintrack.com';
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, JSON.stringify({
      fixedIncome: 80000, variableIncome: 15000,
      emiAmount: 12000, personalLoan: 5000,
      exp_rent: 18000, exp_utilities: 3000, exp_internet: 999, exp_insurance: 2500,
      exp_medical: 1500, exp_education: 5000, exp_grocery: 8000, exp_emergency: 2000,
      exp_transport: 3000, exp_vehicle: 1000, exp_grooming: 800,
      want_shopping: 5000, want_entertainment: 3000, want_travel: 2000,
      want_membership: 1500, want_personalcare: 1000,
      prevSavings: 25000,
      loans: [
        { name: 'Home Loan',    total: 2000000, interest: 8.5, emi: 18000, remaining: 96 },
        { name: 'Car Loan',     total: 500000,  interest: 9.0, emi: 10000, remaining: 48 }
      ]
    }));
  }
  localStorage.setItem('set_currentUser', JSON.stringify(demo));
  window.location.href = 'index.html';
}

function handleLogout() {
  localStorage.removeItem('set_currentUser');
  window.location.href = 'login.html';
}

// Allow pressing Enter in auth forms
document.addEventListener('DOMContentLoaded', () => {
  const loginForm  = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  if (loginForm)  loginForm.addEventListener('keydown',  e => { if (e.key === 'Enter') handleLogin(); });
  if (signupForm) signupForm.addEventListener('keydown', e => { if (e.key === 'Enter') handleSignup(); });
});
