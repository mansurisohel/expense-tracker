/* =============================================
   mood-ui.js — Dynamic theme based on finances
   ============================================= */

function checkMood() {
  const d    = getAppData();
  const income   = calcTotalIncome(d);
  const expenses = calcTotalExpenses(d);
  const wants    = calcTotalWants(d);
  const savings  = income - expenses - wants;
  const hasPending = (d.payLaterItems || []).some(p => !p.paid);
  const hasLoans   = (d.loans || []).length > 0;

  let mood  = 'green';
  let label = 'Financially Stable';
  let icon  = 'fa-smile';
  let text  = 'Stable';

  if (income > 0 && savings < 0) {
    mood  = 'red';
    label = 'Overspending Alert';
    icon  = 'fa-sad-tear';
    text  = 'Overspending';
  } else if (hasPending || hasLoans) {
    mood  = 'orange';
    label = 'Pending Payments';
    icon  = 'fa-exclamation-circle';
    text  = 'Pending';
  }

  // Apply body class
  document.body.classList.remove('mood-red','mood-orange','mood-green');
  document.body.classList.add('mood-' + mood);

  // Update topbar pill
  const moodPill  = document.getElementById('moodPill');
  const moodIcon  = document.getElementById('moodIcon');
  const moodLabel = document.getElementById('moodLabel');
  if (moodPill)  { moodPill.className  = `mood-pill mood-pill-${mood}`; }
  if (moodIcon)  { moodIcon.className  = `fas ${icon}`; }
  if (moodLabel) { moodLabel.textContent = text; }

  // Update sidebar status
  const moodText = document.getElementById('moodText');
  if (moodText)  moodText.textContent = label;

  // Notification dot
  const notifDot = document.getElementById('notifDot');
  if (notifDot)  notifDot.classList.toggle('show', hasPending);
}
