// 모바일 메뉴
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
menu.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });

// 삽화 라이트박스
const buttons = [...document.querySelectorAll('#gallery button')];
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let idx = 0;
function show(i) {
  idx = (i + buttons.length) % buttons.length;
  const img = buttons[idx].querySelector('img');
  lbImg.src = img.src;
  lbImg.alt = img.alt.replace(' 확대', '');
}
function open(i) { show(i); lb.classList.add('open'); document.getElementById('lbClose').focus(); }
function close() { lb.classList.remove('open'); buttons[idx].focus(); }
buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
document.getElementById('lbClose').addEventListener('click', close);
document.getElementById('lbPrev').addEventListener('click', () => show(idx - 1));
document.getElementById('lbNext').addEventListener('click', () => show(idx + 1));
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});

// 프로젝트 상세 모달
const modal = document.getElementById('projModal');
let lastBtn = null;
document.querySelectorAll('.more').forEach(btn => btn.addEventListener('click', () => {
  const p = (window.PROJECTS || []).find(x => x.id === btn.dataset.id);
  if (!p) return;
  lastBtn = btn;
  document.getElementById('pmArt').innerHTML = btn.closest('.card').querySelector('.art').outerHTML;
  document.getElementById('pmCat').textContent = p.category;
  document.getElementById('pmYear').textContent = p.year;
  document.getElementById('pmTitle').textContent = p.title;
  document.getElementById('pmRole').textContent = p.role.join(' · ');
  document.getElementById('pmDesc').textContent = p.description;
  document.getElementById('pmPub').textContent = p.publisher || '해당 없음';
  document.getElementById('pmFmt').textContent = p.format;
  document.getElementById('pmTools').innerHTML = (p.tools || []).map(t => `<span class="tag">${t}</span>`).join('');
  modal.showModal();
}));
document.getElementById('pmClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => lastBtn && lastBtn.focus());
