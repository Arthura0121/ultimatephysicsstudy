// ---- NAV ACTIVE STATE ----
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});

// ---- TAB SYSTEM ----
function initTabs(containerSelector) {
  document.querySelectorAll(containerSelector || '.tabs').forEach(tabs => {
    const btns = tabs.querySelectorAll('.tab-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const parent = tabs.closest('.tab-wrapper') || tabs.parentElement;
        parent.querySelectorAll('.tab-content').forEach(c => {
          c.classList.toggle('active', c.dataset.tab === target);
        });
      });
    });
    if (btns.length) btns[0].click();
  });
}

// ---- QUIZ SYSTEM ----
function initQuiz(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.quiz-option').forEach(opt => {
    opt.addEventListener('click', () => {
      if (opt.closest('.quiz-box').classList.contains('answered')) return;
      opt.closest('.quiz-box').classList.add('answered');
      const isCorrect = opt.dataset.correct === 'true';
      opt.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) {
        opt.closest('.quiz-options').querySelector('[data-correct="true"]').classList.add('correct');
      }
      const fb = opt.closest('.quiz-box').querySelector('.quiz-feedback');
      if (fb) {
        fb.classList.add('show', isCorrect ? 'correct' : 'wrong');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initQuiz('quiz-section');
});
