const DZCore = (() => {
  const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  const NAV_LINKS = [
    { href: 'index.html', id: 'home', fr: 'Accueil', en: 'Home', ar: 'الرئيسية', icon: 'fa-house' },
    { href: 'piano.html', id: 'piano', fr: 'Piano', en: 'Piano', ar: 'البيانو', icon: 'fa-keyboard' },
    { href: 'guitare.html', id: 'guitare', fr: 'Guitare', en: 'Guitar', ar: 'الغيتار', icon: 'fa-guitar' },
    { href: 'academie.html', id: 'academie', fr: 'Académie', en: 'Academy', ar: 'الأكاديمية', icon: 'fa-graduation-cap' },
    { href: 'theorie.html', id: 'theorie', fr: 'Portée & Solfège', en: 'Staff & Theory', ar: 'المدرج والصولفيج', icon: 'fa-music' },
    { href: 'maqamat.html', id: 'maqamat', fr: 'Maqâmât DZ', en: 'Maqâmât', ar: 'المقامات', icon: 'fa-mosque' },
    { href: 'quiz.html', id: 'quiz', fr: 'Quiz Pro', en: 'Quiz Pro', ar: 'المسابقة', icon: 'fa-trophy' }
  ];

  let lang = lsGet('dz_music_lang') || 'fr';

  function getXP() { return parseInt(lsGet('dz_music_xp') || '0', 10) || 0; }
  function addXP(pts) {
    const total = getXP() + pts;
    lsSet('dz_music_xp', String(total));
    const el = document.getElementById('dz-xp-badge');
    if (el) el.textContent = `${total} XP`;
    return total;
  }

  function toast(msg, type = 'info') {
    let box = document.getElementById('dz-toast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'dz-toast';
      document.body.appendChild(box);
    }
    const colors = {
      info: 'bg-slate-900 text-white border border-cyan-500/40',
      ok: 'bg-emerald-600 text-white',
      err: 'bg-rose-600 text-white'
    };
    box.className = `fixed bottom-5 end-5 z-50 px-4 py-3 rounded-2xl text-xs font-bold shadow-2xl transition-all duration-300 ${colors[type] || colors.info}`;
    box.textContent = msg;
    box.style.opacity = '1';
    box.style.transform = 'translateY(0)';
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => {
      box.style.opacity = '0';
      box.style.transform = 'translateY(8px)';
    }, 3000);
  }

  function applyTheme() {
    if (lsGet('dz_music_theme') === 'light') document.documentElement.classList.remove('dark');
    else document.documentElement.classList.add('dark');
  }

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle('dark');
    lsSet('dz_music_theme', dark ? 'dark' : 'light');
  }

  function setLang(l) {
    lang = ['fr', 'en', 'ar'].includes(l) ? l : 'fr';
    lsSet('dz_music_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    location.reload();
  }

  function renderLayout(activeId) {
    applyTheme();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const header = document.getElementById('dz-header');
    if (header) {
      header.innerHTML = `
        <div class="rgb-top-bar fixed top-0 inset-x-0 z-50"></div>
        <header class="sticky top-[3px] z-40 bg-white/85 dark:bg-[#070b14]/88 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80">
          <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <a href="index.html" class="flex items-center gap-3 shrink-0 group">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-fuchsia-500 flex items-center justify-center text-white font-display font-extrabold text-base shadow-lg">DZ</div>
              <div>
                <span class="font-display font-extrabold text-base block leading-none text-slate-900 dark:text-white">DZ Music <span class="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-500 border border-cyan-500/30 align-middle ms-1">PRO</span></span>
                <span class="text-[10px] rgb-text font-semibold">Discover • Learn • Play</span>
              </div>
            </a>

            <nav class="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
              ${NAV_LINKS.map(n => `
                <a href="${n.href}" class="px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  activeId === n.id
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }">
                  <i class="fa-solid ${n.icon}"></i> ${n[lang] || n.fr}
                </a>
              `).join('')}
            </nav>

            <div class="flex items-center gap-2">
              <span id="dz-xp-badge" class="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/30 text-[11px] font-extrabold">${getXP()} XP</span>
              <div class="flex bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-0.5 text-[10px] font-extrabold" dir="ltr">
                ${['fr', 'en', 'ar'].map(l => `
                  <button onclick="DZCore.setLang('${l}')" class="px-2 py-1 rounded-lg transition ${lang === l ? 'bg-emerald-500 text-slate-950' : 'text-slate-600 dark:text-slate-300'}">${l === 'ar' ? 'عربي' : l.toUpperCase()}</button>
                `).join('')}
              </div>
              <button onclick="DZCore.toggleTheme()" aria-label="Changer le thème" class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-amber-400">
                <i class="fa-solid fa-circle-half-stroke"></i>
              </button>
            </div>
          </div>
          <div class="lg:hidden flex items-center gap-1.5 px-4 pb-2.5 overflow-x-auto no-scrollbar">
            ${NAV_LINKS.map(n => `
              <a href="${n.href}" class="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${
                activeId === n.id
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }">${n[lang] || n.fr}</a>
            `).join('')}
          </div>
        </header>
      `;
    }

    const footer = document.getElementById('dz-footer');
    if (footer) {
      footer.innerHTML = `
        <footer class="border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#070b14] py-6 px-4 mt-12">
          <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div><strong class="text-slate-900 dark:text-white font-display">DZ Music Pro</strong> — Created by <span class="text-emerald-500 font-bold">BOUDJEMAA Zemali</span></div>
            <div>Web Developer &amp; Musician • Open Access Mode (Multi-Pages)</div>
          </div>
        </footer>
      `;
    }
  }

  return { lsGet, lsSet, getLang: () => lang, setLang, toggleTheme, toast, getXP, addXP, renderLayout };
})();
