/* Mobile menu: burger button + slide-down panel. Shared by every page. */
(() => {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // PDFs always open in a new tab
  const pdfs = () => document.querySelectorAll('a[href$=".pdf"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  pdfs();

  const css = `
.mb{display:none;flex:none;width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;place-items:center;padding:0;transition:border-color .2s}
.mb:hover{border-color:var(--ink)}
.mb i{position:relative;display:block;width:18px;height:12px}
.mb i::before,.mb i::after,.mb i b{content:"";position:absolute;left:0;width:18px;height:2px;border-radius:2px;background:currentColor;transition:transform .35s cubic-bezier(.2,.7,.1,1),opacity .2s}
.mb i::before{top:0}.mb i b{top:5px}.mb i::after{top:10px}
.mb[aria-expanded=true] i::before{transform:translateY(5px) rotate(45deg)}
.mb[aria-expanded=true] i b{opacity:0}
.mb[aria-expanded=true] i::after{transform:translateY(-5px) rotate(-45deg)}
.mp{position:fixed;inset-inline:0;top:var(--nh,64px);z-index:39;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 30px 60px -30px rgba(0,0,0,.35);padding:8px max(4vw,16px) 22px;max-height:calc(100dvh - var(--nh,64px));overflow-y:auto;transform:translateY(-12px);opacity:0;visibility:hidden;transition:transform .35s cubic-bezier(.2,.7,.1,1),opacity .25s,visibility 0s .35s}
.mp.open{transform:none;opacity:1;visibility:visible;transition:transform .35s cubic-bezier(.2,.7,.1,1),opacity .25s}
.mp ul{list-style:none;margin:0;padding:0}
.mp li a{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;padding:0 4px;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;font:600 19px var(--fd)}
html[lang=ar] .mp li a{font-family:var(--fb)}
.mp li a svg{width:18px;height:18px;color:var(--mute);flex:none;transition:transform .25s,color .25s}
html[dir=rtl] .mp li a svg{transform:scaleX(-1)}
.mp li a:hover svg,.mp li a[aria-current] svg{color:var(--acc)}
.mp li a[aria-current]{color:var(--acc)}
.mp .mbt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}
.mp .mbt a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:14px;text-decoration:none;font:600 15px var(--fb);border:1px solid var(--line);color:var(--ink);background:var(--card)}
.mp .mbt a.pri{background:var(--acc);border-color:var(--acc);color:var(--acc-ink,#fff)}
.mp .mbt svg{width:17px;height:17px;flex:none}
.mv{position:fixed;inset:0;z-index:38;background:rgba(0,0,0,.28);opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}
.mv.open{opacity:1;visibility:visible;transition:opacity .25s}
@media(max-width:900px){
 .mb{display:grid}
 .nav .ctrls{margin-inline-start:auto}
 .nav .back,.nav .cv,.nav .ncv{display:none!important}
}
@media(max-width:560px){.nav .logo>span:not(.av){display:none}.nav{gap:10px!important}}
@media(min-width:901px){.mp,.mv{display:none}}
@media(prefers-reduced-motion:reduce){.mp,.mb i::before,.mb i::after{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const ARW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>';
  const BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>';

  const links = [...nav.querySelectorAll('nav a')];
  const cvA = nav.querySelector('.cv,.ncv');
  const cv = cvA ? cvA.getAttribute('href') : 'https://hazemhijazi.github.io/assets/Hazem_Hijazi_CV_2026.pdf';
  const pf = cv.replace('CV_2026', 'Portfolio_2026');

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'mb';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'mpanel');
  btn.innerHTML = '<i><b></b></i>';
  nav.appendChild(btn);

  const veil = document.createElement('div'); veil.className = 'mv';
  const panel = document.createElement('div'); panel.className = 'mp'; panel.id = 'mpanel';
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Menu');
  document.body.append(veil, panel);

  const ar = () => document.documentElement.lang === 'ar';
  const T = { open: ['Open menu', 'فتح القائمة'], close: ['Close menu', 'إغلاق القائمة'], cv: ['Resume', 'السيرة الذاتية'], pf: ['Portfolio', 'ملف الأعمال'] };
  const L = k => T[k][ar() ? 1 : 0];

  function build() {
    panel.innerHTML = '<ul>' + links.map(a => `<li><a href="${a.getAttribute('href')}"${a.hasAttribute('aria-current') ? ' aria-current="page"' : ''}><span>${a.textContent.trim()}</span>${ARW}</a></li>`).join('') + '</ul>'
      + `<div class="mbt"><a class="pri" href="${cv}" target="_blank" rel="noopener">${DOC}<span>${L('cv')}</span></a><a href="${pf}" target="_blank" rel="noopener">${BOOK}<span>${L('pf')}</span></a></div>`;
  }
  function set(open) {
    if (open) { document.documentElement.style.setProperty('--nh', nav.getBoundingClientRect().height + 'px'); build(); }
    panel.classList.toggle('open', open); veil.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', L(open ? 'close' : 'open'));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { const f = panel.querySelector('a'); f && f.focus({ preventScroll: true }); }
  }
  btn.setAttribute('aria-label', L('open'));
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  veil.addEventListener('click', () => set(false));
  panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 900) set(false); });
  new MutationObserver(() => { btn.setAttribute('aria-label', L(btn.getAttribute('aria-expanded') === 'true' ? 'close' : 'open')); if (panel.classList.contains('open')) build(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
