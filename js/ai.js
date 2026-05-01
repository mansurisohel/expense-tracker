/* =============================================
   ai.js — AI Financial Suggestions (Feature F-6)
   ============================================= */

function generateAiSuggestions() {
  const d      = getAppData();
  const income = calcTotalIncome(d);
  const exp    = calcTotalExpenses(d);
  const wants  = calcTotalWants(d);
  const sav    = income - exp - wants;
  const savRate = income > 0 ? (sav / income) * 100 : 0;

  const cats = {
    'Rent':          d.exp_rent || 0,
    'Grocery':       d.exp_grocery || 0,
    'Medical':       d.exp_medical || 0,
    'Transport':     d.exp_transport || 0,
    'Shopping':      d.want_shopping || 0,
    'Entertainment': d.want_entertainment || 0,
    'Memberships':   d.want_membership || 0,
    'Travel':        d.want_travel || 0,
    'Education':     d.exp_education || 0,
  };
  const maxCat = Object.entries(cats).filter(([,v]) => v > 0).sort((a,b) => b[1]-a[1])[0];

  const items = [];

  if (income <= 0) {
    return [{ icon:'fa-info-circle', color:'#2E86DE',
      text:'Add your income and expenses to receive personalised AI suggestions.' }];
  }

  if (sav < 0) {
    items.push({ icon:'fa-exclamation-triangle', color:'#E74C3C',
      text:`You are overspending by <strong>${fmt(Math.abs(sav))}</strong> this month. Immediate budget review is recommended.` });
  }

  if (maxCat) {
    const potential = fmt(maxCat[1] * 0.12);
    items.push({ icon:'fa-chart-bar', color:'#F39C12',
      text:`Highest spend category: <strong>${maxCat[0]}</strong> at ${fmt(maxCat[1])}. Reducing it by 12% could save you ${potential}/month.` });
  }

  if (savRate < 20 && sav >= 0) {
    items.push({ icon:'fa-piggy-bank', color:'#27AE60',
      text:`Your savings rate is <strong>${savRate.toFixed(1)}%</strong>. Experts recommend at least 20%. Consider the 50-40-10 rule.` });
  } else if (savRate >= 20) {
    items.push({ icon:'fa-check-circle', color:'#27AE60',
      text:`Great discipline! Your savings rate of <strong>${savRate.toFixed(1)}%</strong> is healthy. Keep it up!` });
  }

  if ((d.want_entertainment || 0) > income * 0.06) {
    items.push({ icon:'fa-film', color:'#2E86DE',
      text:`Entertainment spending (${fmt(d.want_entertainment)}) is above 6% of income. Audit streaming subscriptions you rarely use.` });
  }

  if ((d.loans || []).length > 0) {
    const totalDebt = (d.loans || []).reduce((s,l) => s + (l.total||0), 0);
    items.push({ icon:'fa-university', color:'#8e44ad',
      text:`Total debt: <strong>${fmt(totalDebt)}</strong>. Prioritise high-interest loans first (avalanche method) to minimise interest paid.` });
  }

  if ((d.variableIncome || 0) > 0) {
    items.push({ icon:'fa-plus-circle', color:'#27AE60',
      text:`Variable income of <strong>${fmt(d.variableIncome)}</strong> detected — automatically routed to savings. Excellent habit!` });
  }

  if ((d.want_shopping || 0) > income * 0.08) {
    items.push({ icon:'fa-shopping-bag', color:'#F39C12',
      text:`Shopping spend (${fmt(d.want_shopping)}) exceeds 8% of income. Create a monthly shopping budget and stick to it.` });
  }

  if (items.length === 0) {
    items.push({ icon:'fa-star', color:'#27AE60',
      text:'Your finances look great! Continue maintaining your spending habits and review your goals monthly.' });
  }

  return items.slice(0, 5);
}

function renderAiBox(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const items = generateAiSuggestions();
  el.innerHTML = `
    <div class="ai-box">
      <div class="ai-box-header"><i class="fas fa-brain"></i> AI Financial Analysis</div>
      ${items.map(i => `
        <div class="ai-item">
          <i class="fas ${i.icon}" style="color:${i.color}"></i>
          <span>${i.text}</span>
        </div>`).join('')}
    </div>`;
}

/** Sponsor Reward — detect highest contributing category */
function renderSponsorBadge(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const d = getAppData();
  const cats = {
    'Savings':   Math.max(0, calcNetSavings(d)),
    'Grocery':   d.exp_grocery   || 0,
    'Education': d.exp_education || 0,
    'Insurance': d.exp_insurance || 0,
    'Medical':   d.exp_medical   || 0,
  };
  const top = Object.entries(cats).filter(([,v]) => v > 0).sort((a,b) => b[1]-a[1])[0];
  if (!top || top[1] <= 0) {
    el.innerHTML = '<div class="no-data"><i class="fas fa-trophy"></i><p>No data yet. Add expenses to reveal the top contributor badge.</p></div>';
    return;
  }
  el.innerHTML = `
    <div class="sponsor-card">
      <div class="sponsor-trophy"><i class="fas fa-trophy"></i></div>
      <h3>Top Contributor</h3>
      <p style="font-size:17px;font-weight:900;margin:8px 0;">${top[0]}</p>
      <p class="sponsor-sub">Highest allocation: <strong>${fmt(top[1])}</strong></p>
      <span class="badge badge-gold" style="margin-top:10px;"><i class="fas fa-star"></i> Top Sponsor Badge</span>
    </div>`;
}
