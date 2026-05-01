/* =============================================
   charts.js — All Chart.js chart renderers
   ============================================= */

const _charts = {};

function destroyChart(key) {
  if (_charts[key]) { _charts[key].destroy(); delete _charts[key]; }
}

/* ---- Expense Trend Line Chart ---- */
function renderTrendChart(canvasId) {
  destroyChart('trend');
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const d       = getAppData();
  const income  = calcTotalIncome(d);
  const expWant = calcTotalExpenses(d) + calcTotalWants(d);
  const sav     = Math.max(0, income - expWant);
  const months  = ['Oct','Nov','Dec','Jan','Feb','Mar'];
  const vars    = [0.82, 0.87, 1.12, 0.91, 0.96, 1.0];

  _charts.trend = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        { label: 'Expenses', data: vars.map(v => Math.round(expWant * v)),
          borderColor:'#E74C3C', backgroundColor:'rgba(231,76,60,0.07)', fill:true, tension:0.4, pointRadius:5, pointBackgroundColor:'#E74C3C' },
        { label: 'Savings',  data: vars.map(v => Math.round(sav * v)),
          borderColor:'#27AE60', backgroundColor:'rgba(39,174,96,0.07)', fill:true, tension:0.4, pointRadius:5, pointBackgroundColor:'#27AE60' }
      ]
    },
    options: { responsive:true, plugins:{ legend:{ position:'top' } }, scales:{ y:{ beginAtZero:true, ticks:{ callback: v=>'₹'+v.toLocaleString('en-IN') } } } }
  });
}

/* ---- Category Doughnut Chart ---- */
function renderCategoryChart(canvasId) {
  destroyChart('category');
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const d = getAppData();
  const data = [
    d.exp_rent||0, d.exp_grocery||0, d.exp_medical||0, d.exp_transport||0,
    d.want_shopping||0, d.want_entertainment||0, d.exp_utilities||0, d.exp_education||0
  ];
  if (data.every(v => v === 0)) return;
  _charts.category = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Rent','Grocery','Medical','Transport','Shopping','Entertainment','Utilities','Education'],
      datasets: [{ data,
        backgroundColor:['#2E86DE','#27AE60','#E74C3C','#F39C12','#9b59b6','#1abc9c','#e67e22','#3498db'],
        borderWidth:2, borderColor:'#fff' }]
    },
    options: { responsive:true, plugins:{ legend:{ position:'right', labels:{ boxWidth:12, font:{ size:11 } } } } }
  });
}

/* ---- Savings Growth Bar Chart ---- */
function renderSavingsGrowthChart(canvasId) {
  destroyChart('savingsGrowth');
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const d       = getAppData();
  const income  = calcTotalIncome(d);
  const expWant = calcTotalExpenses(d) + calcTotalWants(d);
  const monthly = Math.max(0, income - expWant);
  const prev    = d.prevSavings || 0;
  const months  = ['Oct','Nov','Dec','Jan','Feb','Mar'];
  const cumulative = months.map((_,i) => Math.round(prev + monthly * (i+1) * 0.9));
  _charts.savingsGrowth = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{ label:'Cumulative Savings', data: cumulative,
        backgroundColor:'rgba(39,174,96,0.7)', borderColor:'#27AE60', borderWidth:2, borderRadius:6 }]
    },
    options: { responsive:true, plugins:{ legend:{ display:false } }, scales:{ y:{ beginAtZero:true, ticks:{ callback:v=>'₹'+v.toLocaleString('en-IN') } } } }
  });
}

/* ---- Budget Comparison Bar Chart ---- */
function renderBudgetChart(canvasId, actSav, actExp, actWant) {
  destroyChart('budget');
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  _charts.budget = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Savings','Expenses','Wants'],
      datasets: [
        { label:'Your %',   data:[actSav,actExp,actWant], backgroundColor:['rgba(39,174,96,0.75)','rgba(46,134,222,0.75)','rgba(243,156,18,0.75)'], borderRadius:6 },
        { label:'Target %', data:[50,40,10],               backgroundColor:['rgba(39,174,96,0.2)','rgba(46,134,222,0.2)','rgba(243,156,18,0.2)'],   borderRadius:6 }
      ]
    },
    options: { responsive:true, plugins:{ legend:{ position:'top' } }, scales:{ y:{ max:100, beginAtZero:true, ticks:{ callback:v=>v+'%' } } } }
  });
}

/* ---- Debt Payoff Projection ---- */
function renderDebtPayoffChart(canvasId) {
  destroyChart('debtPayoff');
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const loans = getAppData().loans || [];
  if (!loans.length) return;
  const labels = ['Now','3mo','6mo','9mo','1yr','2yr'];
  const milestones = [0,3,6,9,12,24];
  const colors = ['#E74C3C','#F39C12','#9b59b6','#2E86DE','#1abc9c'];
  const datasets = loans.map((loan,i) => {
    const monthlyInterest = loan.total * (loan.interest / 100 / 12);
    const principal       = Math.max(0, (loan.emi || 0) - monthlyInterest);
    const data = milestones.map(m => Math.max(0, loan.total - principal * m));
    return { label:loan.name||`Loan ${i+1}`, data, borderColor:colors[i%colors.length], backgroundColor:colors[i%colors.length]+'20', fill:false, tension:0.3, pointRadius:4 };
  });
  _charts.debtPayoff = new Chart(ctx, {
    type:'line',
    data:{ labels, datasets },
    options:{ responsive:true, plugins:{ legend:{ position:'top' } }, scales:{ y:{ beginAtZero:true, ticks:{ callback:v=>'₹'+v.toLocaleString('en-IN') } } } }
  });
}
