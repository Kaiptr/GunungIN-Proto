import { DEFAULT_DATA } from './data.js';

const STORAGE_KEY = 'gunungin_demo_state_v4';

const ICONS = {
  map: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>`,
  book: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
  compass: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path stroke-linecap="round" stroke-linejoin="round" d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/></svg>`,
  bag: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>`,
  search: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
  cart: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
  play: `<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg>`,
  shield: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
  gift: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg>`,
  download: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>`,
  check: `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`,
  plane: `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>`
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...parsed,
        mountains: structuredClone(DEFAULT_DATA.mountains),
        gearItems: structuredClone(DEFAULT_DATA.gearItems),
        hikerLevel: parsed.hikerLevel || 'Pemula',
        tripDate: parsed.tripDate || '2026-12-20',
        completedModules: parsed.completedModules || [],
        mitraTab: parsed.mitraTab || 'pesanan',
        gearCart: parsed.gearCart || [],
        gearDays: parsed.gearDays || 2,
        mitraProfile: parsed.mitraProfile || {
          name: 'Kumaha Adventure',
          city: 'Tasikmalaya / Kuningan',
          phone: '0812-3456-7890',
          bank: 'BCA 1234567890 a.n. Kumaha Adventure',
          nib: 'NIB-2026-88412',
          cert: 'Sertifikat Pemandu Gunung APGI & P3K',
          verificationStatus: 'Terverifikasi',
          submittedAt: '20 Nov 2026'
        }
      };
    }
  } catch {}
  return {
    role: 'pendaki',
    tab: 'beranda',
    selectedMountainId: 'ciremai',
    offlineDownloaded: { ciremai: true, cikuray: false, papandayan: false },
    simulatedOffline: false,
    completedModules: [],
    checkedItems: ['c1', 'c2'],
    orders: structuredClone(DEFAULT_DATA.initialOrders),
    partners: structuredClone(DEFAULT_DATA.initialPartners),
    mountains: structuredClone(DEFAULT_DATA.mountains),
    trips: structuredClone(DEFAULT_DATA.trips),
    gearItems: structuredClone(DEFAULT_DATA.gearItems),
    hikerLevel: 'Pemula',
    tripDate: '2026-12-20',
    mitraTab: 'pesanan',
    gearCart: [],
    gearDays: 2,
    mitraProfile: {
      name: 'Kumaha Adventure',
      city: 'Tasikmalaya / Kuningan',
      phone: '0812-3456-7890',
      bank: 'BCA 1234567890 a.n. Kumaha Adventure',
      nib: 'NIB-2026-88412',
      cert: 'Sertifikat Pemandu Gunung APGI & P3K',
      verificationStatus: 'Terverifikasi',
      submittedAt: '20 Nov 2026'
    },
    searchQuery: ''
  };
}

let state = loadState();
let mapInstance = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  saveState();
  render();
  showToast('Data demo berhasil direset ke kondisi awal.');
}

function formatRp(num) {
  return 'Rp' + Number(num).toLocaleString('id-ID');
}

function showToast(msg) {
  const wrap = document.createElement('div');
  wrap.className = 'fixed top-20 inset-x-0 z-50 flex justify-center px-4 pointer-events-none';
  wrap.innerHTML = `<div class="bg-secondary text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg animate-fade-in text-center max-w-sm">${msg}</div>`;
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 2600);
}

function openModal(html) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="bg-white w-full max-w-[480px] rounded-t-2xl sm:rounded-2xl p-5 max-h-[88dvh] overflow-y-auto shadow-2xl animate-fade-in">
      ${html}
    </div>
  `;
  root.classList.remove('hidden');
  root.classList.add('flex');
  root.onclick = (e) => {
    if (e.target === root) closeModal();
  };
}

function closeModal() {
  const root = document.getElementById('modal-root');
  root.classList.add('hidden');
  root.classList.remove('flex');
  root.innerHTML = '';
}

function updateNetworkBadge() {
  const el = document.getElementById('network-status');
  const topBtn = document.getElementById('btn-sim-offline-top');
  const isOffline = !navigator.onLine || state.simulatedOffline;
  if (el) {
    el.innerHTML = isOffline
      ? '<span class="text-amber-700 font-semibold">Mode Offline (Pesawat)</span>'
      : '<span class="text-emerald-700 font-semibold">Online</span> • Siap Offline';
  }
  if (topBtn) {
    topBtn.className = `hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${
      state.simulatedOffline
        ? 'bg-amber-50 border-amber-300 text-amber-800'
        : 'border-[#DCE2D5] text-secondary hover:bg-stone-50'
    }`;
    topBtn.innerHTML = `${ICONS.plane}<span>${state.simulatedOffline ? 'Mode Pesawat: Aktif' : 'Mode Pesawat'}</span>`;
  }
}

window.addEventListener('online', updateNetworkBadge);
window.addEventListener('offline', updateNetworkBadge);

function renderRoleBar() {
  document.querySelectorAll('.role-btn').forEach((btn) => {
    const active = btn.dataset.role === state.role;
    btn.className = `role-btn px-2.5 py-1 rounded-md transition ${
      active ? 'bg-primary text-white shadow-sm' : 'text-neutraltext hover:text-secondary'
    }`;
    btn.onclick = () => {
      state.role = btn.dataset.role;
      saveState();
      render();
    };
  });
}

function renderNavs() {
  const mobileNav = document.getElementById('bottom-nav');
  const deskNav = document.getElementById('desktop-nav');

  if (state.role !== 'pendaki') {
    mobileNav?.classList.add('hidden');
    deskNav?.classList.add('md:hidden');
    return;
  }
  mobileNav?.classList.remove('hidden');
  deskNav?.classList.remove('md:hidden');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.className = `nav-btn flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[11px] transition ${
      active ? 'text-primary bg-stone-100 font-extrabold' : 'text-neutraltext font-medium'
    }`;
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      saveState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    };
  });

  document.querySelectorAll('.desk-nav-btn').forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.className = `desk-nav-btn px-3.5 py-2 rounded-lg transition ${
      active ? 'bg-[#EEF2EA] text-primary font-extrabold' : 'text-neutraltext font-medium hover:bg-stone-100 hover:text-secondary'
    }`;
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      saveState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    };
  });
}

/* ==================== PENDAKI: BERANDA ==================== */
function getFilteredMountains() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return state.mountains;
  return state.mountains.filter((m) =>
    m.name.toLowerCase().includes(q) ||
    m.location.toLowerCase().includes(q) ||
    m.grade.toLowerCase().includes(q)
  );
}

function renderMountainCardsHtml(list) {
  if (!list.length) {
    return `
      <div class="col-span-full tv-card p-8 text-center space-y-2">
        <p class="text-sm font-bold text-secondary">Gunung "${state.searchQuery}" tidak ditemukan</p>
        <p class="text-xs text-neutraltext">Coba kata kunci lain seperti <strong>Ciremai</strong>, <strong>Cikuray</strong>, atau <strong>Papandayan</strong>.</p>
      </div>
    `;
  }
  return list.map((m) => `
    <div class="tv-card overflow-hidden flex flex-col">
      <div class="relative h-44 bg-stone-200">
        <img src="${m.image}" alt="${m.name}" class="w-full h-full object-cover" />
        <div class="absolute top-3 left-3 flex gap-1.5">
          <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/95 text-secondary shadow-sm">${m.grade} • ${m.gradeScore}</span>
          ${state.offlineDownloaded[m.id] ? '<span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-900/85 text-white">Offline Siap</span>' : ''}
        </div>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-start gap-2">
            <h3 class="text-base font-bold text-secondary">${m.name}</h3>
            <span class="text-xs font-semibold text-neutraltext shrink-0">${m.elevation} mdpl</span>
          </div>
          <p class="text-xs text-neutraltext mt-0.5">${m.location}</p>
          <div class="flex items-center justify-between mt-3 pt-3 border-t border-[#F0F2EC] text-xs">
            <span class="font-medium text-secondary">${m.weather.condition}, ${m.weather.tempC}°C</span>
            <span class="font-semibold px-2 py-0.5 rounded ${m.weather.climbabilityPct >= 80 ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}">
              Layak ${m.weather.climbabilityPct}%
            </span>
          </div>
        </div>
        <div class="flex gap-2 pt-1">
          <button data-select-mountain="${m.id}" class="flex-1 text-xs font-semibold bg-primary hover:bg-secondary text-white py-2 rounded-lg transition">Detail Jalur</button>
          <button data-go-tab="hub" class="text-xs font-semibold border border-[#DCE2D5] hover:bg-stone-50 text-secondary px-3.5 py-2 rounded-lg transition">Open Trip</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderBeranda() {
  const checkedCount = state.checkedItems.length;
  const totalCheck = DEFAULT_DATA.checklistTemplate.length;
  const checkPct = Math.round((checkedCount / totalCheck) * 100);
  const filteredMountains = getFilteredMountains();

  return `
    <div class="animate-fade-in">
      <!-- Real Photo Hero Banner -->
      <section class="relative bg-secondary text-white pt-8 pb-20 md:pt-12 md:pb-24 px-4 md:px-6 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80" alt="Pegunungan Indonesia" class="absolute inset-0 w-full h-full object-cover opacity-45" />
        <div class="absolute inset-0 bg-gradient-to-r from-[#182213]/90 via-[#1F2B18]/75 to-[#2D3E23]/55"></div>
        <div class="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold text-stone-200 mb-1.5">Selamat datang kembali, Rani Pratama</p>
            <h1 class="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight">
              Rencanakan Pendakian Lebih Aman &amp; Terukur
            </h1>
            <p class="text-xs md:text-sm text-stone-200/90 mt-2 max-w-xl">
              Pantau grade jalur resmi, prakiraan cuaca gunung, peta offline, hingga kebutuhan open trip dan sewa perlengkapan dalam satu platform.
            </p>
          </div>
          <div class="flex items-center gap-2 lg:hidden">
            <button id="btn-sim-offline" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg border transition ${
              state.simulatedOffline ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white/15 border-white/25 text-white backdrop-blur'
            }">
              ${ICONS.plane}<span>${state.simulatedOffline ? 'Mode Pesawat: Aktif' : 'Mode Pesawat'}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Floating Search & Quick Services -->
      <section class="max-w-7xl mx-auto px-4 md:px-6 -mt-12 relative z-10">
        <div class="bg-white rounded-2xl shadow-[0_8px_30px_rgba(16,24,12,0.08)] border border-[#E5E8E1] p-4 md:p-5 space-y-4">
          <div class="grid grid-cols-4 gap-2 md:gap-3">
            <button data-go-tab="maps" class="flex flex-col md:flex-row items-center md:justify-start gap-1.5 md:gap-3 p-2.5 md:px-3.5 rounded-xl hover:bg-[#F5F7F3] border border-transparent hover:border-[#E2E5DE] transition text-center md:text-left">
              <div class="w-9 h-9 rounded-lg bg-[#EEF2EA] text-primary flex items-center justify-center shrink-0">${ICONS.map}</div>
              <div>
                <p class="text-[11px] md:text-xs font-bold text-secondary">Peta Offline</p>
                <p class="hidden md:block text-[11px] text-neutraltext">Jalur &amp; Grade IMGS</p>
              </div>
            </button>
            <button data-go-tab="academy" class="flex flex-col md:flex-row items-center md:justify-start gap-1.5 md:gap-3 p-2.5 md:px-3.5 rounded-xl hover:bg-[#F5F7F3] border border-transparent hover:border-[#E2E5DE] transition text-center md:text-left">
              <div class="w-9 h-9 rounded-lg bg-[#EEF2EA] text-primary flex items-center justify-center shrink-0">${ICONS.book}</div>
              <div>
                <p class="text-[11px] md:text-xs font-bold text-secondary">Safety Academy</p>
                <p class="hidden md:block text-[11px] text-neutraltext">${state.completedModules.length}/${DEFAULT_DATA.academyModules.length} Modul Video</p>
              </div>
            </button>
            <button data-go-tab="hub" class="flex flex-col md:flex-row items-center md:justify-start gap-1.5 md:gap-3 p-2.5 md:px-3.5 rounded-xl hover:bg-[#F5F7F3] border border-transparent hover:border-[#E2E5DE] transition text-center md:text-left">
              <div class="w-9 h-9 rounded-lg bg-[#EEF2EA] text-primary flex items-center justify-center shrink-0">${ICONS.compass}</div>
              <div>
                <p class="text-[11px] md:text-xs font-bold text-secondary">Open Trip</p>
                <p class="hidden md:block text-[11px] text-neutraltext">${state.trips.length} Jadwal Tersedia</p>
              </div>
            </button>
            <button data-go-tab="hub" class="flex flex-col md:flex-row items-center md:justify-start gap-1.5 md:gap-3 p-2.5 md:px-3.5 rounded-xl hover:bg-[#F5F7F3] border border-transparent hover:border-[#E2E5DE] transition text-center md:text-left">
              <div class="w-9 h-9 rounded-lg bg-[#EEF2EA] text-primary flex items-center justify-center shrink-0">${ICONS.bag}</div>
              <div>
                <p class="text-[11px] md:text-xs font-bold text-secondary">Sewa Alat</p>
                <p class="hidden md:block text-[11px] text-neutraltext">Katalog &amp; Keranjang</p>
              </div>
            </button>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5">
            <div class="relative flex-1">
              <input id="search-mountain" type="text" value="${state.searchQuery}" placeholder="Cari gunung tujuan atau kabupaten (mis. Ciremai, Garut)..."
                class="w-full bg-[#F7F8F6] border border-[#DCE2D5] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:bg-white transition" />
              <span class="absolute left-3.5 top-3 text-neutraltext">${ICONS.search}</span>
            </div>
            <button id="btn-search-explore" class="bg-primary hover:bg-secondary text-white font-semibold text-xs md:text-sm px-5 py-2.5 rounded-xl transition shrink-0">
              Eksplorasi Jalur
            </button>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 md:px-6 pt-7 space-y-8">
        <section>
          <div class="flex justify-between items-end mb-4">
            <div>
              <h2 class="text-base md:text-xl font-bold text-secondary">Destinasi Gunung &amp; Kondisi Cuaca</h2>
              <p class="text-xs text-neutraltext">Informasi ketinggian, grade kesulitan IMGS, dan kelayakan pendakian terkini</p>
            </div>
            <button data-go-tab="maps" class="text-xs font-semibold text-primary hover:underline shrink-0">Lihat Semua Peta</button>
          </div>

          <div id="mountain-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${renderMountainCardsHtml(filteredMountains)}
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div data-go-tab="academy" class="tv-card p-5 cursor-pointer flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-xs font-bold text-secondary">Checklist Persiapan Pendakian</span>
                <span class="text-xs font-bold text-primary">${checkPct}% Selesai</span>
              </div>
              <div class="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-2.5">
                <div class="h-full bg-primary rounded-full transition-all" style="width:${checkPct}%"></div>
              </div>
              <p class="text-xs text-neutraltext">${checkedCount} dari ${totalCheck} perlengkapan wajib &amp; dokumen sudah disiapkan.</p>
            </div>
            <p class="text-xs font-semibold text-primary mt-3">Buka Persiapan &amp; Safety Academy →</p>
          </div>

          <div data-go-tab="profil" class="tv-card p-5 cursor-pointer flex items-center justify-between gap-4">
            <div>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700">Program Referral</span>
              <h3 class="text-sm font-bold text-secondary mt-2">Ajak Teman Mendaki Bersama</h3>
              <p class="text-xs text-neutraltext mt-0.5">Gunakan kode <strong class="text-primary">GUNUNGIN-RANI26</strong> di halaman Profil untuk potongan sewa alat.</p>
            </div>
            <div class="w-11 h-11 rounded-xl bg-[#EEF2EA] text-primary flex items-center justify-center shrink-0">${ICONS.gift}</div>
          </div>
        </section>
      </div>
    </div>
  `;
}

/* ==================== PENDAKI: MAPS ==================== */
function renderMaps() {
  const m = state.mountains.find((x) => x.id === state.selectedMountainId) || state.mountains[0];
  const isDownloaded = !!state.offlineDownloaded[m.id];

  return `
    <div class="max-w-7xl mx-auto px-4 md:px-6 pt-5 space-y-5 animate-fade-in">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="text-lg md:text-2xl font-bold text-secondary">Peta Jalur &amp; Panduan Offline</h1>
          <p class="text-xs text-neutraltext">Informasi ketinggian, grade kesulitan IMGS, prakiraan cuaca, dan titik pos</p>
        </div>
        <select id="map-mountain-select" class="bg-white border border-[#DCE2D5] rounded-xl px-3.5 py-2 text-xs font-semibold text-secondary shadow-sm">
          ${state.mountains.map((mt) => `<option value="${mt.id}" ${mt.id === m.id ? 'selected' : ''}>${mt.name} (${mt.elevation} mdpl)</option>`).join('')}
        </select>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 space-y-4">
          <div class="tv-card p-3.5 flex items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-secondary">${isDownloaded ? 'Peta Offline Tersimpan di Perangkat' : 'Peta Offline Belum Diunduh'}</p>
              <p class="text-[11px] text-neutraltext">${m.trailName} • ${m.offlineSizeMb} MB • Diperbarui ${m.trailUpdatedAt}</p>
            </div>
            <button id="btn-toggle-offline-map" data-id="${m.id}" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg transition ${
              isDownloaded ? 'bg-[#EEF2EA] text-primary' : 'bg-primary text-white'
            }">
              ${isDownloaded ? `${ICONS.check}<span>Tersimpan</span>` : `${ICONS.download}<span>Unduh Offline</span>`}
            </button>
          </div>

          <div id="maplibre-view" class="map-container"></div>

          <!-- Weather & Climbability -->
          <div class="tv-card p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <p class="text-sm font-bold text-secondary">${m.weather.condition} • ${m.weather.tempC}°C</p>
                <p class="text-xs text-neutraltext">Kecepatan angin ${m.weather.windKmh} km/j • Peluang hujan ${m.weather.rainProb}%</p>
              </div>
              <div class="text-right">
                <span class="inline-block text-xs font-bold px-2.5 py-1 rounded-md ${m.weather.climbabilityPct >= 80 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}">
                  Layak Didaki ${m.weather.climbabilityPct}%
                </span>
                <p class="text-[11px] text-neutraltext mt-0.5">${m.weather.climbabilityLabel}</p>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2.5 pt-2.5 border-t border-[#F0F2EC] text-center">
              ${m.weather.forecast.map((f) => `
                <div class="bg-[#F7F8F6] rounded-lg p-2.5">
                  <p class="text-[11px] font-semibold text-secondary">${f.day}</p>
                  <p class="text-xs font-bold text-primary mt-0.5">${f.temp}</p>
                  <p class="text-[11px] text-neutraltext">Hujan ${f.rain}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Grade IMGS -->
          <div class="tv-card p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-[11px] font-semibold text-neutraltext">Standar Grading Jalur (IMGS)</p>
                <h3 class="text-sm font-bold text-secondary">${m.grade} — ${m.gradeCategory} <span class="text-primary">(Skor ${m.gradeScore})</span></h3>
              </div>
              <button id="btn-info-grade" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#DCE2D5] hover:bg-stone-50 text-secondary transition">Detail Kriteria</button>
            </div>
            <div class="grid grid-cols-4 gap-2 text-center pt-1">
              <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Morfologi</p><p class="text-xs font-bold text-secondary">${m.gradeBreakdown.morfologi}</p></div>
              <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Geografi</p><p class="text-xs font-bold text-secondary">${m.gradeBreakdown.geografi}</p></div>
              <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Cuaca</p><p class="text-xs font-bold text-secondary">${m.gradeBreakdown.meteorologis}</p></div>
              <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Biologi</p><p class="text-xs font-bold text-secondary">${m.gradeBreakdown.biologi}</p></div>
            </div>
            <p class="text-[11px] text-neutraltext">Sumber: ${m.gradeSource}</p>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="grid grid-cols-3 gap-2.5 text-center">
            <div class="tv-card p-3">
              <p class="text-[11px] text-neutraltext">Jarak Total</p>
              <p class="text-sm font-bold text-secondary mt-0.5">${m.distanceKm} km</p>
            </div>
            <div class="tv-card p-3">
              <p class="text-[11px] text-neutraltext">Elevasi Naik</p>
              <p class="text-sm font-bold text-secondary mt-0.5">+${m.elevationGain} m</p>
            </div>
            <div class="tv-card p-3">
              <p class="text-[11px] text-neutraltext">Estimasi</p>
              <p class="text-xs font-bold text-secondary mt-1">${m.duration.split('(')[0]}</p>
            </div>
          </div>

          <div class="tv-card p-4 md:p-5">
            <h3 class="text-sm font-bold text-secondary mb-4">Titik Pos &amp; Sumber Air (${m.trailName})</h3>
            <div class="space-y-3.5 border-l-2 border-stone-200 ml-2 pl-4">
              ${m.waypoints.map((w) => {
                const badge = w.type === 'water' ? 'Sumber Air' : w.type === 'danger' ? 'Waspada' : w.type === 'summit' ? 'Puncak' : w.type === 'camp' ? 'Area Camp' : 'Pos';
                const badgeCls = w.type === 'danger' ? 'bg-red-50 text-red-700' : w.type === 'water' ? 'bg-sky-50 text-sky-700' : 'bg-stone-100 text-stone-700';
                return `
                  <div class="relative">
                    <span class="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white"></span>
                    <div class="flex justify-between items-center gap-2">
                      <p class="text-xs font-bold text-secondary">${w.name}</p>
                      <span class="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded ${badgeCls}">${badge}</span>
                    </div>
                    <p class="text-[11px] text-neutraltext mt-0.5">${w.elev} mdpl • KM ${w.km} — ${w.note}</p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function initMapLibre() {
  const container = document.getElementById('maplibre-view');
  if (!container || typeof maplibregl === 'undefined') return;
  const m = state.mountains.find((x) => x.id === state.selectedMountainId) || state.mountains[0];

  if (mapInstance) {
    mapInstance.remove();
    mapInstance = null;
  }

  const lineCoords = m.waypoints.map((w) => w.coords);
  const style = {
    version: 8,
    sources: {
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '© OpenStreetMap'
      },
      trail: {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: { type: 'LineString', coordinates: lineCoords }
        }
      }
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': '#E4EAD9' } },
      { id: 'osm-tiles', type: 'raster', source: 'osm', paint: { 'raster-opacity': state.simulatedOffline ? 0.15 : 0.85 } },
      {
        id: 'trail-line',
        type: 'line',
        source: 'trail',
        paint: { 'line-color': '#1F2B18', 'line-width': 3.5, 'line-dasharray': [2, 1] }
      }
    ]
  };

  mapInstance = new maplibregl.Map({
    container: 'maplibre-view',
    style,
    center: m.center,
    zoom: 12.5
  });

  m.waypoints.forEach((w) => {
    const popup = new maplibregl.Popup({ offset: 18 }).setHTML(
      `<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:12px;"><strong>${w.name}</strong><br/>${w.elev} mdpl • ${w.note}</div>`
    );
    new maplibregl.Marker({ color: w.type === 'danger' ? '#B91C1C' : '#3B4F2E' })
      .setLngLat(w.coords)
      .setPopup(popup)
      .addTo(mapInstance);
  });
}

/* ==================== PENDAKI: ACADEMY & PREPARATION ==================== */
function renderAcademy() {
  const doneCount = state.completedModules.length;
  const totalMod = DEFAULT_DATA.academyModules.length;

  return `
    <div class="max-w-7xl mx-auto px-4 md:px-6 pt-5 space-y-5 animate-fade-in">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 class="text-lg md:text-2xl font-bold text-secondary">Safety Academy &amp; Persiapan</h1>
          <p class="text-xs text-neutraltext">Materi keselamatan pendakian dilengkapi video edukasi dan daftar perlengkapan</p>
        </div>
        <div class="tv-card px-4 py-3 min-w-[240px]">
          <div class="flex justify-between items-center mb-1.5 text-xs">
            <span class="font-semibold text-secondary">Progres Belajar</span>
            <span class="font-bold text-primary">${doneCount}/${totalMod} Selesai</span>
          </div>
          <div class="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
            <div class="h-full bg-primary rounded-full" style="width:${Math.round((doneCount / totalMod) * 100)}%"></div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 space-y-3">
          <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Modul Keselamatan</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${DEFAULT_DATA.academyModules.map((mod) => {
              const isDone = state.completedModules.includes(mod.id);
              return `
                <div class="tv-card p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[11px] font-semibold px-2 py-0.5 rounded ${isDone ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-100 text-stone-700'}">
                        ${isDone ? 'Selesai' : mod.subfeature} • ${mod.duration}
                      </span>
                      ${mod.videoEmbedUrl ? `<span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EEF2EA] text-primary">${ICONS.play}<span>Video</span></span>` : ''}
                    </div>
                    <h3 class="text-sm font-bold text-secondary mt-2">${mod.title}</h3>
                    <p class="text-xs text-neutraltext mt-1">${mod.summary}</p>
                  </div>
                  <button data-open-module="${mod.id}" class="w-full text-xs font-semibold bg-primary hover:bg-secondary text-white py-2 rounded-lg transition">
                    ${isDone ? 'Ulas Materi' : 'Pelajari Sekarang'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="tv-card p-4 space-y-3">
            <div class="flex justify-between items-center">
              <h2 class="text-sm font-bold text-secondary">Profil &amp; Persiapan Fisik</h2>
              <span class="text-[11px] font-semibold text-neutraltext">Personalisasi</span>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <label class="text-[11px] text-neutraltext font-medium block mb-1">Pengalaman</label>
                <select id="select-hiker-level" class="w-full bg-[#F7F8F6] border border-[#DCE2D5] rounded-lg px-2.5 py-2 font-semibold text-secondary">
                  <option ${state.hikerLevel === 'Pemula' ? 'selected' : ''}>Pemula</option>
                  <option ${state.hikerLevel === 'Menengah' ? 'selected' : ''}>Menengah</option>
                  <option ${state.hikerLevel === 'Mahir' ? 'selected' : ''}>Mahir</option>
                </select>
              </div>
              <div>
                <label class="text-[11px] text-neutraltext font-medium block mb-1">Tanggal Berangkat</label>
                <input id="input-trip-date" type="date" value="${state.tripDate}" class="w-full bg-[#F7F8F6] border border-[#DCE2D5] rounded-lg px-2.5 py-2 font-semibold text-secondary" />
              </div>
            </div>
            <div class="space-y-2.5 pt-1">
              <div class="flex items-center justify-between">
                <p class="text-xs font-bold text-secondary">Rekomendasi Gerakan (${state.hikerLevel})</p>
                <span class="text-[10px] font-medium text-neutraltext">Klik kartu untuk detail</span>
              </div>
              <div class="space-y-2">
                ${(DEFAULT_DATA.physicalExercises[state.hikerLevel] || DEFAULT_DATA.physicalExercises.Pemula).map((ex) => `
                  <div data-open-exercise="${ex.id}" class="flex gap-3 p-2 rounded-xl border border-[#E5E8E1] bg-[#F7F8F6] hover:bg-white hover:border-[#CFD6C8] transition cursor-pointer items-center">
                    <div class="w-20 h-14 rounded-lg overflow-hidden bg-stone-200 shrink-0 relative">
                      <img src="${ex.mediaUrl}" alt="${ex.name}" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex-1 min-w-0">
                      <h4 class="text-xs font-bold text-secondary truncate">${ex.name}</h4>
                      <p class="text-[11px] font-semibold text-primary">${ex.target}</p>
                      <p class="text-[10px] text-neutraltext line-clamp-1 mt-0.5">${ex.cue}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="tv-card p-4">
            <h2 class="text-sm font-bold text-secondary mb-1">Checklist Perlengkapan</h2>
            <p class="text-[11px] text-neutraltext mb-3">Tersimpan otomatis di perangkat Anda</p>
            <div class="space-y-1.5">
              ${DEFAULT_DATA.checklistTemplate.map((item) => {
                const checked = state.checkedItems.includes(item.id);
                return `
                  <label class="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F7F8F6] cursor-pointer">
                    <input type="checkbox" data-check-item="${item.id}" ${checked ? 'checked' : ''} class="w-4 h-4 accent-primary rounded" />
                    <span class="flex-1 text-xs font-medium ${checked ? 'line-through text-neutraltext' : 'text-secondary'}">${item.label}</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600">${item.category}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==================== PENDAKI: TRIP & GEAR HUB ==================== */
function renderHub() {
  const cartQty = state.gearCart.reduce((s, x) => s + x.qty, 0);

  return `
    <div class="max-w-7xl mx-auto px-4 md:px-6 pt-5 space-y-6 animate-fade-in">
      <div class="flex items-center justify-between gap-3">
        <div>
          <h1 class="text-lg md:text-2xl font-bold text-secondary">Trip &amp; Gear Hub</h1>
          <p class="text-xs text-neutraltext">Pemesanan Open Trip dan sewa perlengkapan pendakian dari mitra terverifikasi</p>
        </div>
        <button id="btn-open-gear-cart" class="relative shrink-0 bg-secondary hover:bg-primary text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm transition">
          ${ICONS.cart}
          <span>Keranjang</span>
          ${cartQty > 0 ? `<span class="bg-white text-secondary text-[10px] font-bold px-1.5 py-0.5 rounded-full">${cartQty}</span>` : ''}
        </button>
      </div>

      <section class="space-y-3">
        <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Open Trip Pilihan</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.trips.map((t) => `
            <div class="tv-card overflow-hidden flex flex-col justify-between">
              <div>
                <div class="relative h-36 bg-stone-200">
                  <img src="${t.image}" alt="${t.title}" class="w-full h-full object-cover" />
                  <span class="absolute top-2.5 left-2.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/95 text-secondary">${t.partner}</span>
                  <span class="absolute bottom-2.5 right-2.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-black/65 text-white">Sisa ${t.quotaLeft} kuota</span>
                </div>
                <div class="p-4">
                  <h3 class="text-sm font-bold text-secondary leading-snug">${t.title}</h3>
                  <p class="text-xs text-neutraltext mt-1">Jadwal: ${t.date}</p>
                </div>
              </div>
              <div class="px-4 pb-4 flex items-center justify-between">
                <span class="text-base font-bold text-primary">${formatRp(t.price)}</span>
                <button data-book-trip="${t.id}" class="text-xs font-semibold bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition">Pesan Trip</button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="space-y-3">
        <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Katalog Sewa Alat (Kumaha Adventure)</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.gearItems.map((g) => `
            <div class="tv-card p-3.5 flex gap-3.5 items-center">
              <img src="${g.image}" alt="${g.name}" class="w-20 h-20 rounded-xl object-cover shrink-0 bg-stone-200" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="text-xs font-bold text-secondary truncate">${g.name}</h4>
                  <span class="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700">Stok ${g.stock}</span>
                </div>
                <p class="text-xs text-primary font-bold mt-0.5">${formatRp(g.pricePerDay)}/hari</p>
                <p class="text-[11px] text-neutraltext mt-0.5 line-clamp-1">${g.specs}</p>
                <div class="flex items-center gap-2 mt-2.5">
                  <button data-gear-detail="${g.id}" class="text-[11px] font-semibold border border-[#DCE2D5] hover:bg-stone-50 text-secondary px-3 py-1.5 rounded-lg transition">Detail</button>
                  <button data-add-gear="${g.id}" class="flex-1 text-[11px] font-semibold bg-primary hover:bg-secondary text-white px-3 py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition">
                    ${ICONS.cart}<span>Tambah</span>
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="space-y-3">
        <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Ulasan Penyedia Sewa</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${DEFAULT_DATA.rentalReviews.map((r) => `
            <div class="tv-card p-4">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-xs font-bold text-secondary">${r.user} • ${r.partner}</span>
                <span class="text-xs font-bold text-amber-600">★ ${r.rating}</span>
              </div>
              <p class="text-xs text-neutraltext">"${r.comment}"</p>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

function openBookingModal(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;

  openModal(`
    <div class="flex justify-between items-center mb-3">
      <h3 class="text-base font-bold text-secondary">Pemesanan Open Trip</h3>
      <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600">Simulasi</span>
    </div>
    <p class="text-xs font-bold text-primary mb-1">${trip.title}</p>
    <p class="text-[11px] text-neutraltext mb-3">Mitra: ${trip.partner} • ${trip.date}</p>

    <div class="space-y-2 mb-4">
      <p class="text-xs font-bold text-secondary">Tambah Sewa Alat (Opsional, 2 Hari):</p>
      ${state.gearItems.slice(0, 3).map((g) => `
        <label class="flex items-center justify-between p-2.5 border border-[#E2E6DC] rounded-xl text-xs cursor-pointer">
          <div class="flex items-center gap-2">
            <input type="checkbox" class="gear-addon accent-primary" value="${g.id}" data-price="${g.pricePerDay * 2}" data-name="${g.name}" />
            <span class="font-medium text-secondary">${g.name}</span>
          </div>
          <span class="font-semibold text-primary">+${formatRp(g.pricePerDay * 2)}</span>
        </label>
      `).join('')}
    </div>

    <div class="bg-[#F7F8F6] rounded-xl p-3 text-xs space-y-1 mb-4">
      <div class="flex justify-between"><span>Paket Open Trip</span><span class="font-semibold">${formatRp(trip.price)}</span></div>
      <div class="flex justify-between"><span>Tambahan Sewa Alat</span><span id="modal-gear-total" class="font-semibold">Rp0</span></div>
      <div class="flex justify-between"><span>Biaya Layanan</span><span class="font-semibold">Rp20.000</span></div>
      <div class="border-t border-[#DCE2D5] pt-1.5 flex justify-between text-sm font-bold text-secondary">
        <span>Total Pembayaran</span><span id="modal-grand-total">${formatRp(trip.price + 20000)}</span>
      </div>
    </div>

    <button id="btn-confirm-booking" class="w-full bg-primary hover:bg-secondary text-white font-semibold text-sm py-2.5 rounded-xl transition">
      Konfirmasi &amp; Bayar
    </button>
  `);

  const updateTotal = () => {
    let gearSum = 0;
    document.querySelectorAll('.gear-addon:checked').forEach((cb) => {
      gearSum += Number(cb.dataset.price);
    });
    document.getElementById('modal-gear-total').textContent = formatRp(gearSum);
    document.getElementById('modal-grand-total').textContent = formatRp(trip.price + gearSum + 20000);
  };

  document.querySelectorAll('.gear-addon').forEach((cb) => cb.addEventListener('change', updateTotal));

  document.getElementById('btn-confirm-booking').onclick = () => {
    const selectedGears = [];
    let gearSum = 0;
    document.querySelectorAll('.gear-addon:checked').forEach((cb) => {
      selectedGears.push(cb.dataset.name);
      gearSum += Number(cb.dataset.price);
    });

    const newOrder = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      userName: 'Rani Pratama',
      type: selectedGears.length ? 'Open Trip + Sewa Alat' : 'Open Trip',
      title: trip.title,
      gearSummary: selectedGears.length ? selectedGears.join(', ') : 'Tidak ada tambahan alat',
      total: trip.price + gearSum + 20000,
      platformFee: 20000,
      status: 'Menunggu Konfirmasi Mitra',
      createdAt: 'Baru saja'
    };

    state.orders.unshift(newOrder);
    if (trip.quotaLeft > 0) trip.quotaLeft -= 1;
    saveState();
    closeModal();
    state.tab = 'profil';
    render();
    showToast('Pesanan berhasil dibuat. e-Voucher tersedia di Profil.');
  };
}

/* ==================== PENDAKI: PROFIL ==================== */
function renderProfil() {
  return `
    <div class="max-w-5xl mx-auto px-4 md:px-6 pt-5 space-y-5 animate-fade-in">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div class="md:col-span-5 space-y-4">
          <div class="tv-card p-5 flex items-center gap-4">
            <img src="./assets/logo.png" alt="Rani" class="w-14 h-14 rounded-full border border-[#DCE2D5]" />
            <div>
              <h2 class="text-base font-bold text-secondary">Rani Pratama</h2>
              <p class="text-xs text-neutraltext">Pendaki ${state.hikerLevel}</p>
              <span class="inline-block mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">SIMAKSI Simulasi Aktif</span>
            </div>
          </div>

          <div class="tv-card p-4 space-y-2.5">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-xs font-bold text-secondary">Kode Referral Anda</h3>
                <p class="text-[11px] text-neutraltext">Bagikan ke teman untuk diskon sewa alat &amp; open trip</p>
              </div>
              <span class="text-primary">${ICONS.gift}</span>
            </div>
            <div class="flex items-center gap-2 bg-[#F7F8F6] border border-[#DCE2D5] rounded-xl p-2">
              <code id="referral-code" class="flex-1 text-xs font-bold tracking-wider text-primary pl-1">GUNUNGIN-RANI26</code>
              <button id="btn-copy-referral" class="bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-lg">Salin</button>
            </div>
          </div>

          <button id="btn-sos-demo" class="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 transition">
            ${ICONS.shield}<span>Tombol Darurat SOS</span>
          </button>

          <button id="btn-reset-demo" class="w-full bg-white border border-[#DCE2D5] hover:bg-stone-50 text-secondary font-semibold text-xs py-2.5 rounded-xl transition">
            Reset Data Demo
          </button>
        </div>

        <div class="md:col-span-7 space-y-3">
          <h3 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Riwayat Pesanan &amp; e-Voucher (${state.orders.length})</h3>
          ${state.orders.map((o) => `
            <div class="tv-card p-4">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-xs font-bold text-primary">${o.id}</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded ${
                  o.status === 'Dikonfirmasi' || o.status === 'Check-in Berhasil' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
                }">${o.status}</span>
              </div>
              <h4 class="text-sm font-bold text-secondary">${o.title}</h4>
              <p class="text-xs text-neutraltext mt-0.5">${o.gearSummary}</p>
              <div class="flex justify-between items-center mt-3 pt-2.5 border-t border-[#F0F2EC]">
                <span class="text-sm font-bold text-secondary">${formatRp(o.total)}</span>
                <span class="text-[11px] font-semibold text-primary">e-Voucher Aktif</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==================== MITRA DASHBOARD ==================== */
function renderMitra() {
  const mp = state.mitraProfile;
  const partnerRecord = state.partners.find((p) => p.name === mp.name);
  const isVerified = partnerRecord ? partnerRecord.verified : mp.verificationStatus === 'Terverifikasi';
  const statusLabel = isVerified ? 'Terverifikasi' : mp.verificationStatus;

  const contentHtml = state.mitraTab === 'profil' ? `
    <div class="grid grid-cols-1 md:grid-cols-12 gap-5 animate-fade-in">
      <div class="md:col-span-6 space-y-4">
        <div class="tv-card p-5 space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-bold text-secondary">${mp.name}</h2>
              <p class="text-xs text-neutraltext">${mp.city} • Rating 4.9</p>
            </div>
            <span class="text-[11px] font-semibold px-2.5 py-1 rounded-md ${isVerified ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}">${statusLabel}</span>
          </div>
          <div class="grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#F0F2EC]">
            <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Open Trip</p><p class="text-xs font-bold text-secondary">${state.trips.filter((t) => t.partner === mp.name).length} Paket</p></div>
            <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Alat Sewa</p><p class="text-xs font-bold text-secondary">${state.gearItems.length} Jenis</p></div>
            <div class="bg-[#F7F8F6] rounded-lg p-2"><p class="text-[10px] text-neutraltext">Pesanan</p><p class="text-xs font-bold text-secondary">${state.orders.length}</p></div>
          </div>
        </div>

        <div class="tv-card p-4 space-y-2.5">
          <h3 class="text-xs font-bold text-secondary">Pengajuan Verifikasi Mitra</h3>
          <p class="text-xs text-neutraltext">Mitra terverifikasi memperoleh lencana resmi dan prioritas tampil di halaman pencarian pendaki.</p>
          <button id="btn-open-verify-mitra" class="w-full bg-primary hover:bg-secondary text-white font-semibold text-xs py-2.5 rounded-xl transition">
            ${isVerified ? 'Perbarui Dokumen Verifikasi' : 'Ajukan Verifikasi Mitra'}
          </button>
        </div>
      </div>

      <div class="md:col-span-6">
        <div class="tv-card p-5 space-y-2.5 text-xs">
          <h3 class="text-xs font-bold text-neutraltext uppercase tracking-wider mb-1">Data Usaha &amp; Legalitas</h3>
          <div class="flex justify-between py-2 border-b border-[#F0F2EC]"><span class="text-neutraltext">Kontak PIC</span><span class="font-semibold text-secondary">${mp.phone}</span></div>
          <div class="flex justify-between py-2 border-b border-[#F0F2EC]"><span class="text-neutraltext">Rekening Pencairan</span><span class="font-semibold text-secondary">${mp.bank}</span></div>
          <div class="flex justify-between py-2 border-b border-[#F0F2EC]"><span class="text-neutraltext">Dokumen NIB/Izin</span><span class="font-semibold text-secondary">${mp.nib}</span></div>
          <div class="flex justify-between py-2"><span class="text-neutraltext">Sertifikasi</span><span class="font-semibold text-secondary text-right">${mp.cert}</span></div>
        </div>
      </div>
    </div>
  ` : `
    <div class="space-y-4">
      <div class="tv-card p-4 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-bold text-secondary">Status Akun: ${statusLabel}</p>
          <p class="text-[11px] text-neutraltext">Pengajuan verifikasi terhubung langsung ke Panel Admin</p>
        </div>
        <button id="btn-quick-verify-mitra" class="text-xs font-semibold border border-[#DCE2D5] hover:bg-stone-50 text-secondary px-3.5 py-2 rounded-lg transition">Ajukan Verifikasi</button>
      </div>

      <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Pesanan Masuk (${state.orders.length})</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        ${state.orders.map((o) => `
          <div class="tv-card p-4">
            <div class="flex justify-between items-center mb-1">
              <span class="text-xs font-bold text-primary">${o.id} • ${o.userName}</span>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700">${o.status}</span>
            </div>
            <p class="text-sm font-bold text-secondary">${o.title}</p>
            <p class="text-xs text-neutraltext mt-0.5">${o.gearSummary}</p>
            <div class="flex gap-2 mt-3">
              <button data-mitra-action="confirm" data-id="${o.id}" class="flex-1 bg-primary text-white text-xs font-semibold py-2 rounded-lg">Konfirmasi</button>
              <button data-mitra-action="checkin" data-id="${o.id}" class="flex-1 border border-[#DCE2D5] text-secondary text-xs font-semibold py-2 rounded-lg">Check-in</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return `
    <div class="max-w-5xl mx-auto px-4 md:px-6 pt-5 space-y-4 animate-fade-in">
      <div class="bg-secondary text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-semibold text-stone-300">Dashboard Mitra (B2B) • ${statusLabel}</span>
          <h1 class="text-xl font-bold mt-0.5">${mp.name}</h1>
        </div>
        <div class="grid grid-cols-2 gap-1 bg-white/10 p-1 rounded-xl text-xs font-semibold shrink-0">
          <button data-mitra-tab="pesanan" class="px-3.5 py-1.5 rounded-lg transition ${state.mitraTab === 'pesanan' ? 'bg-white text-secondary' : 'text-white/80'}">Pesanan</button>
          <button data-mitra-tab="profil" class="px-3.5 py-1.5 rounded-lg transition ${state.mitraTab === 'profil' ? 'bg-white text-secondary' : 'text-white/80'}">Profil Mitra</button>
        </div>
      </div>

      ${contentHtml}
    </div>
  `;
}

/* ==================== ADMIN PANEL ==================== */
function renderAdmin() {
  const totalRevenue = state.orders.reduce((acc, o) => acc + (o.platformFee || 20000), 0);

  return `
    <div class="max-w-5xl mx-auto px-4 md:px-6 pt-5 space-y-5 animate-fade-in">
      <div class="bg-primary text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-semibold text-stone-200">Panel Admin GUNUNGin</span>
          <h1 class="text-xl font-bold mt-0.5">Kontrol Ekosistem &amp; Verifikasi</h1>
          <p class="text-xs text-stone-200 mt-1">Estimasi Pendapatan Platform: <strong>${formatRp(totalRevenue)}</strong></p>
        </div>
        <button id="btn-reset-demo" class="bg-white text-secondary font-semibold text-xs px-4 py-2 rounded-lg shrink-0">
          Reset Data Demo
        </button>
      </div>

      <div class="space-y-3">
        <h2 class="text-xs font-bold text-neutraltext uppercase tracking-wider">Daftar Mitra (${state.partners.length})</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${state.partners.map((p) => `
            <div class="tv-card p-4 flex items-center justify-between gap-3">
              <div>
                <h3 class="text-sm font-bold text-secondary">${p.name}</h3>
                <p class="text-xs text-neutraltext">${p.city} • Rating ${p.rating}</p>
              </div>
              <button data-verify-partner="${p.id}" class="text-xs font-semibold px-3.5 py-1.5 rounded-lg transition ${
                p.verified ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
              }">
                ${p.verified ? 'Terverifikasi' : 'Verifikasi'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==================== MAIN RENDER & EVENTS ==================== */
function render() {
  updateNetworkBadge();
  renderRoleBar();
  renderNavs();

  const main = document.getElementById('main-content');
  if (state.role === 'mitra') {
    main.innerHTML = renderMitra();
  } else if (state.role === 'admin') {
    main.innerHTML = renderAdmin();
  } else {
    if (state.tab === 'maps') main.innerHTML = renderMaps();
    else if (state.tab === 'academy') main.innerHTML = renderAcademy();
    else if (state.tab === 'hub') main.innerHTML = renderHub();
    else if (state.tab === 'profil') main.innerHTML = renderProfil();
    else main.innerHTML = renderBeranda();
  }

  bindEvents();
  if (state.role === 'pendaki' && state.tab === 'maps') {
    setTimeout(initMapLibre, 50);
  }
}

function bindEvents() {
  document.querySelectorAll('[data-go-tab]').forEach((el) => {
    el.onclick = () => {
      state.role = 'pendaki';
      state.tab = el.dataset.goTab;
      saveState();
      render();
    };
  });

  document.querySelectorAll('[data-select-mountain]').forEach((el) => {
    el.onclick = () => {
      state.selectedMountainId = el.dataset.selectMountain;
      state.tab = 'maps';
      saveState();
      render();
    };
  });

  const searchInput = document.getElementById('search-mountain');
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.searchQuery = e.target.value;
      const grid = document.getElementById('mountain-grid');
      if (grid) {
        grid.innerHTML = renderMountainCardsHtml(getFilteredMountains());
        grid.querySelectorAll('[data-select-mountain]').forEach((el) => {
          el.onclick = () => {
            state.selectedMountainId = el.dataset.selectMountain;
            state.tab = 'maps';
            saveState();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            render();
          };
        });
        grid.querySelectorAll('[data-go-tab]').forEach((el) => {
          el.onclick = () => {
            state.role = 'pendaki';
            state.tab = el.dataset.goTab;
            saveState();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            render();
          };
        });
      }
    };
  }

  const exploreSearchBtn = document.getElementById('btn-search-explore');
  if (exploreSearchBtn) {
    exploreSearchBtn.onclick = () => {
      const matches = getFilteredMountains();
      if (matches.length > 0) {
        state.selectedMountainId = matches[0].id;
        state.tab = 'maps';
        saveState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      } else {
        showToast('Gunung tidak ditemukan. Coba Ciremai, Cikuray, atau Papandayan.');
      }
    };
  }

  const toggleSimOffline = () => {
    state.simulatedOffline = !state.simulatedOffline;
    saveState();
    render();
    showToast(state.simulatedOffline ? 'Mode Pesawat aktif (Simulasi Offline)' : 'Mode Online aktif');
  };

  const simOfflineBtn = document.getElementById('btn-sim-offline');
  if (simOfflineBtn) simOfflineBtn.onclick = toggleSimOffline;
  const simOfflineTopBtn = document.getElementById('btn-sim-offline-top');
  if (simOfflineTopBtn) simOfflineTopBtn.onclick = toggleSimOffline;

  const mapSelect = document.getElementById('map-mountain-select');
  if (mapSelect) {
    mapSelect.onchange = (e) => {
      state.selectedMountainId = e.target.value;
      saveState();
      render();
    };
  }

  const toggleOfflineMap = document.getElementById('btn-toggle-offline-map');
  if (toggleOfflineMap) {
    toggleOfflineMap.onclick = () => {
      const id = toggleOfflineMap.dataset.id;
      state.offlineDownloaded[id] = !state.offlineDownloaded[id];
      saveState();
      render();
      showToast(state.offlineDownloaded[id] ? 'Peta offline disimpan.' : 'Peta offline dihapus.');
    };
  }

  const infoGradeBtn = document.getElementById('btn-info-grade');
  if (infoGradeBtn) {
    infoGradeBtn.onclick = () => {
      openModal(`
        <h3 class="text-base font-bold text-secondary mb-2">Standar Grading Jalur (IMGS)</h3>
        <p class="text-[11px] text-neutraltext mb-3">Berdasarkan Modul Grading Jalur Pendakian Gunung KSDAE &amp; FMI (Skor maks 36):</p>
        <div class="space-y-2 text-xs">
          <div class="p-2.5 rounded-lg bg-[#F7F8F6]"><strong>Grade I — Sangat Mudah (12–15)</strong>: Lereng &lt;15°, jalur jelas, PP tanpa bermalam.</div>
          <div class="p-2.5 rounded-lg bg-[#F7F8F6]"><strong>Grade II — Mudah (16–20)</strong>: Lereng 15–25°, 5–8 km, cocok untuk pemula dengan persiapan baik.</div>
          <div class="p-2.5 rounded-lg bg-[#F7F8F6]"><strong>Grade III — Menengah (21–24)</strong>: Lereng 25–35°, 8–12 km, wajib bermalam &amp; navigasi dasar.</div>
          <div class="p-2.5 rounded-lg bg-[#F7F8F6]"><strong>Grade IV — Berat (25–29)</strong>: Lereng &gt;35°, &gt;12 km, medan berbatu/tebing, khusus pendaki terlatih.</div>
          <div class="p-2.5 rounded-lg bg-[#F7F8F6]"><strong>Grade V — Sangat Berat (30–36)</strong>: Medan ekstrem, cuaca ekstrem, butuh teknik survival &amp; rescue.</div>
        </div>
        <button id="btn-close-grade" class="w-full mt-4 bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">Tutup</button>
      `);
      document.getElementById('btn-close-grade').onclick = closeModal;
    };
  }

  document.querySelectorAll('[data-open-module]').forEach((btn) => {
    btn.onclick = () => {
      const mod = DEFAULT_DATA.academyModules.find((m) => m.id === btn.dataset.openModule);
      if (!mod) return;
      const videoHtml = mod.videoEmbedUrl ? `
        <div class="mb-4">
          <div class="rounded-xl overflow-hidden border border-[#DCE2D5] bg-black aspect-[9/14] max-h-[420px] mx-auto">
            <iframe src="${mod.videoEmbedUrl}" class="w-full h-full" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="flex justify-between items-center mt-1.5 text-[11px] text-neutraltext">
            <span>Video Edukasi (${mod.videoAuthor || 'TikTok'})</span>
            <a href="${mod.videoUrl}" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary underline">Buka di TikTok</a>
          </div>
        </div>
      ` : '';
      openModal(`
        <div class="flex items-start justify-between gap-2 mb-2">
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700">${mod.level} • ${mod.duration}</span>
          <button id="btn-exit-module" aria-label="Tutup materi" class="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 text-secondary font-bold text-sm flex items-center justify-center transition">✕</button>
        </div>
        <h3 class="text-base font-bold text-secondary mb-3">${mod.title}</h3>
        ${videoHtml}
        <ul class="space-y-2 text-xs text-secondary list-disc pl-4 mb-5">
          ${mod.points.map((p) => `<li>${p}</li>`).join('')}
        </ul>
        <button id="btn-complete-mod" class="w-full bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">
          Tandai Selesai
        </button>
      `);
      document.getElementById('btn-exit-module').onclick = closeModal;
      document.getElementById('btn-complete-mod').onclick = () => {
        if (!state.completedModules.includes(mod.id)) state.completedModules.push(mod.id);
        saveState();
        closeModal();
        render();
        showToast('Modul Safety Academy selesai.');
      };
    };
  });

  document.querySelectorAll('[data-check-item]').forEach((cb) => {
    cb.onchange = () => {
      const id = cb.dataset.checkItem;
      if (cb.checked && !state.checkedItems.includes(id)) state.checkedItems.push(id);
      else state.checkedItems = state.checkedItems.filter((x) => x !== id);
      saveState();
      render();
    };
  });

  const hikerLevelSel = document.getElementById('select-hiker-level');
  if (hikerLevelSel) {
    hikerLevelSel.onchange = (e) => {
      state.hikerLevel = e.target.value;
      saveState();
      render();
    };
  }

  const tripDateInp = document.getElementById('input-trip-date');
  if (tripDateInp) {
    tripDateInp.onchange = (e) => {
      state.tripDate = e.target.value;
      saveState();
    };
  }

  document.querySelectorAll('[data-open-exercise]').forEach((card) => {
    card.onclick = () => {
      const list = DEFAULT_DATA.physicalExercises[state.hikerLevel] || DEFAULT_DATA.physicalExercises.Pemula;
      const ex = list.find((item) => item.id === card.dataset.openExercise);
      if (!ex) return;
      openModal(`
        <div class="rounded-xl overflow-hidden bg-stone-200 h-48 mb-3">
          <img src="${ex.mediaUrl}" alt="${ex.name}" class="w-full h-full object-cover" />
        </div>
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700">Latihan ${state.hikerLevel}</span>
        <h3 class="text-base font-bold text-secondary mt-2">${ex.name}</h3>
        <p class="text-xs font-bold text-primary mt-0.5 mb-3">Target: ${ex.target}</p>
        <div class="bg-[#F7F8F6] rounded-xl p-3 text-xs text-secondary mb-4">
          <strong>Panduan Gerakan:</strong>
          <p class="text-neutraltext mt-1">${ex.cue}</p>
        </div>
        <button id="btn-close-ex" class="w-full bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">Tutup</button>
      `);
      document.getElementById('btn-close-ex').onclick = closeModal;
    };
  });

  document.querySelectorAll('[data-book-trip]').forEach((btn) => {
    btn.onclick = () => openBookingModal(btn.dataset.bookTrip);
  });

  document.querySelectorAll('[data-gear-detail]').forEach((btn) => {
    btn.onclick = () => {
      const g = state.gearItems.find((x) => x.id === btn.dataset.gearDetail);
      if (!g) return;
      openModal(`
        <img src="${g.image}" alt="${g.name}" class="w-full h-44 object-cover rounded-xl mb-3 bg-stone-200" />
        <div class="flex justify-between items-start gap-2 mb-1">
          <h3 class="text-base font-bold text-secondary">${g.name}</h3>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-700 shrink-0">Stok ${g.stock}</span>
        </div>
        <p class="text-xs font-bold text-primary mb-3">${formatRp(g.pricePerDay)} / hari • ${g.partner}</p>
        <div class="bg-[#F7F8F6] rounded-xl p-3 text-xs space-y-2 mb-4">
          <div><strong class="text-secondary">Spesifikasi Produk:</strong><p class="text-neutraltext mt-0.5">${g.specs}</p></div>
          <div><strong class="text-secondary">Ketentuan Sewa:</strong><p class="text-neutraltext mt-0.5">${g.terms}</p></div>
        </div>
        <button id="btn-modal-add-gear" class="w-full bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">
          Tambah ke Keranjang Sewa
        </button>
      `);
      document.getElementById('btn-modal-add-gear').onclick = () => {
        const ex = state.gearCart.find((c) => c.id === g.id);
        if (ex) ex.qty += 1;
        else state.gearCart.push({ id: g.id, qty: 1 });
        saveState();
        closeModal();
        render();
        showToast(`${g.name} ditambahkan ke keranjang.`);
      };
    };
  });

  document.querySelectorAll('[data-add-gear]').forEach((btn) => {
    btn.onclick = () => {
      const g = state.gearItems.find((x) => x.id === btn.dataset.addGear);
      if (!g) return;
      const ex = state.gearCart.find((c) => c.id === g.id);
      if (ex) ex.qty += 1;
      else state.gearCart.push({ id: g.id, qty: 1 });
      saveState();
      render();
      showToast(`${g.name} ditambahkan ke keranjang.`);
    };
  });

  const openCartBtn = document.getElementById('btn-open-gear-cart');
  if (openCartBtn) {
    openCartBtn.onclick = () => {
      const renderCartModal = () => {
        if (state.gearCart.length === 0) {
          openModal(`
            <div class="text-center py-6 space-y-3">
              <div class="w-12 h-12 rounded-full bg-stone-100 text-secondary mx-auto flex items-center justify-center">${ICONS.cart}</div>
              <h3 class="text-base font-bold text-secondary">Keranjang Sewa Kosong</h3>
              <p class="text-xs text-neutraltext">Pilih perlengkapan di Katalog Sewa Alat untuk memulai penyewaan.</p>
              <button id="btn-close-empty-cart" class="bg-primary text-white text-xs font-semibold px-5 py-2.5 rounded-xl">Tutup</button>
            </div>
          `);
          document.getElementById('btn-close-empty-cart').onclick = closeModal;
          return;
        }
        const subtotal = state.gearCart.reduce((sum, c) => {
          const g = state.gearItems.find((x) => x.id === c.id);
          return sum + (g ? g.pricePerDay * c.qty * state.gearDays : 0);
        }, 0);
        const fee = 20000;
        openModal(`
          <div class="flex justify-between items-center mb-3">
            <h3 class="text-base font-bold text-secondary">Checkout Sewa Alat</h3>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600">Simulasi</span>
          </div>
          <div class="flex items-center justify-between bg-[#F7F8F6] rounded-xl p-2.5 mb-3 text-xs">
            <span class="font-semibold text-secondary">Durasi Sewa:</span>
            <select id="cart-days-select" class="bg-white border border-[#DCE2D5] rounded-lg px-2.5 py-1 font-semibold text-primary">
              ${[1,2,3,4,5,6,7].map((d) => `<option value="${d}" ${state.gearDays === d ? 'selected' : ''}>${d} Hari</option>`).join('')}
            </select>
          </div>
          <div class="space-y-2 mb-4 max-h-48 overflow-y-auto">
            ${state.gearCart.map((c) => {
              const g = state.gearItems.find((x) => x.id === c.id);
              if (!g) return '';
              return `
                <div class="flex items-center justify-between border border-[#E2E6DC] rounded-xl p-2.5 text-xs">
                  <div class="min-w-0 flex-1 pr-2">
                    <p class="font-bold text-secondary truncate">${g.name}</p>
                    <p class="text-[11px] text-primary font-semibold">${formatRp(g.pricePerDay * c.qty * state.gearDays)}</p>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button data-cart-dec="${g.id}" class="w-6 h-6 rounded-md bg-stone-100 font-bold">-</button>
                    <span class="font-bold w-4 text-center">${c.qty}</span>
                    <button data-cart-inc="${g.id}" class="w-6 h-6 rounded-md bg-stone-100 font-bold">+</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="bg-[#F7F8F6] rounded-xl p-3 text-xs space-y-1 mb-4">
            <div class="flex justify-between"><span>Subtotal Sewa (${state.gearDays} hari)</span><span class="font-semibold">${formatRp(subtotal)}</span></div>
            <div class="flex justify-between"><span>Biaya Layanan</span><span class="font-semibold">${formatRp(fee)}</span></div>
            <div class="border-t border-[#DCE2D5] pt-1.5 flex justify-between text-sm font-bold text-secondary">
              <span>Total Checkout</span><span>${formatRp(subtotal + fee)}</span>
            </div>
          </div>
          <button id="btn-checkout-gear" class="w-full bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">
            Checkout &amp; Bayar Sekarang
          </button>
        `);
        document.getElementById('cart-days-select').onchange = (e) => {
          state.gearDays = Number(e.target.value);
          saveState();
          renderCartModal();
        };
        document.querySelectorAll('[data-cart-inc]').forEach((b) => {
          b.onclick = () => {
            const item = state.gearCart.find((x) => x.id === b.dataset.cartInc);
            if (item) item.qty += 1;
            saveState();
            renderCartModal();
            render();
          };
        });
        document.querySelectorAll('[data-cart-dec]').forEach((b) => {
          b.onclick = () => {
            const idx = state.gearCart.findIndex((x) => x.id === b.dataset.cartDec);
            if (idx > -1) {
              if (state.gearCart[idx].qty > 1) state.gearCart[idx].qty -= 1;
              else state.gearCart.splice(idx, 1);
            }
            saveState();
            renderCartModal();
            render();
          };
        });
        document.getElementById('btn-checkout-gear').onclick = () => {
          const summary = state.gearCart.map((c) => {
            const g = state.gearItems.find((x) => x.id === c.id);
            return `${g?.name} (${c.qty}x, ${state.gearDays} hari)`;
          }).join(', ');
          state.orders.unshift({
            id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
            userName: 'Rani Pratama',
            type: 'Sewa Alat Gunung',
            title: `Sewa Perlengkapan (${state.gearDays} Hari) • Kumaha Adventure`,
            gearSummary: summary,
            total: subtotal + fee,
            platformFee: fee,
            status: 'Menunggu Konfirmasi Mitra',
            createdAt: 'Baru saja'
          });
          state.gearCart = [];
          saveState();
          closeModal();
          state.tab = 'profil';
          render();
          showToast('Checkout berhasil. e-Voucher tersedia di Profil.');
        };
      };
      renderCartModal();
    };
  }

  const sosBtn = document.getElementById('btn-sos-demo');
  if (sosBtn) {
    sosBtn.onclick = () => {
      openModal(`
        <div class="text-center space-y-3">
          <div class="w-12 h-12 rounded-full bg-red-50 text-red-600 mx-auto flex items-center justify-center">${ICONS.shield}</div>
          <h3 class="text-base font-bold text-red-700">Simulasi Sinyal Darurat SOS</h3>
          <p class="text-xs text-neutraltext">Dalam mode operasional penuh, koordinat GPS terakhir Anda akan dikirimkan ke basecamp dan kontak darurat.</p>
          <p class="text-xs font-semibold text-secondary bg-[#F7F8F6] p-2.5 rounded-xl">Koordinat Simulasi: -6.8925, 108.4067 (Gunung Ciremai)</p>
          <button id="btn-close-sos" class="w-full bg-secondary text-white font-semibold text-xs py-2.5 rounded-xl">Tutup</button>
        </div>
      `);
      document.getElementById('btn-close-sos').onclick = closeModal;
    };
  }

  document.querySelectorAll('[data-mitra-tab]').forEach((btn) => {
    btn.onclick = () => {
      state.mitraTab = btn.dataset.mitraTab;
      saveState();
      render();
    };
  });

  const openVerifyModal = () => {
    const mp = state.mitraProfile;
    openModal(`
      <div class="flex justify-between items-center mb-3">
        <h3 class="text-base font-bold text-secondary">Ajukan Verifikasi Mitra</h3>
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600">Simulasi</span>
      </div>
      <p class="text-[11px] text-neutraltext mb-3">Lengkapi data usaha untuk diverifikasi oleh Admin GUNUNGin.</p>
      <div class="space-y-2.5 text-xs mb-4">
        <div>
          <label class="text-[11px] font-semibold text-neutraltext block mb-1">Nama Usaha / Operator</label>
          <input id="vm-name" type="text" value="${mp.name}" class="w-full border border-[#DCE2D5] rounded-lg px-3 py-2 font-medium text-secondary" />
        </div>
        <div>
          <label class="text-[11px] font-semibold text-neutraltext block mb-1">Kota / Basecamp Operasional</label>
          <input id="vm-city" type="text" value="${mp.city}" class="w-full border border-[#DCE2D5] rounded-lg px-3 py-2 font-medium text-secondary" />
        </div>
        <div>
          <label class="text-[11px] font-semibold text-neutraltext block mb-1">Nomor NIB / Dokumen Usaha</label>
          <input id="vm-nib" type="text" value="${mp.nib}" class="w-full border border-[#DCE2D5] rounded-lg px-3 py-2 font-medium text-secondary" />
        </div>
        <div>
          <label class="text-[11px] font-semibold text-neutraltext block mb-1">Rekening Pencairan</label>
          <input id="vm-bank" type="text" value="${mp.bank}" class="w-full border border-[#DCE2D5] rounded-lg px-3 py-2 font-medium text-secondary" />
        </div>
        <div>
          <label class="text-[11px] font-semibold text-neutraltext block mb-1">Sertifikat Pemandu / P3K</label>
          <input id="vm-cert" type="text" value="${mp.cert}" class="w-full border border-[#DCE2D5] rounded-lg px-3 py-2 font-medium text-secondary" />
        </div>
      </div>
      <button id="btn-submit-verify-mitra" class="w-full bg-primary text-white font-semibold text-xs py-2.5 rounded-xl">
        Kirim Pengajuan ke Admin
      </button>
    `);
    document.getElementById('btn-submit-verify-mitra').onclick = () => {
      mp.name = document.getElementById('vm-name').value.trim() || mp.name;
      mp.city = document.getElementById('vm-city').value.trim() || mp.city;
      mp.nib = document.getElementById('vm-nib').value.trim() || mp.nib;
      mp.bank = document.getElementById('vm-bank').value.trim() || mp.bank;
      mp.cert = document.getElementById('vm-cert').value.trim() || mp.cert;
      mp.verificationStatus = 'Menunggu Verifikasi Admin';
      mp.submittedAt = 'Baru saja';

      const existing = state.partners.find((p) => p.name === mp.name);
      if (existing) {
        existing.verified = false;
        existing.city = mp.city;
        existing.status = 'Menunggu Verifikasi';
      } else {
        state.partners.unshift({ id: 'p-' + Date.now(), name: mp.name, city: mp.city, rating: 4.9, verified: false, status: 'Menunggu Verifikasi' });
      }
      saveState();
      closeModal();
      render();
      showToast('Pengajuan verifikasi terkirim ke Panel Admin.');
    };
  };

  const verifyMitraBtn = document.getElementById('btn-open-verify-mitra');
  if (verifyMitraBtn) verifyMitraBtn.onclick = openVerifyModal;
  const quickVerifyBtn = document.getElementById('btn-quick-verify-mitra');
  if (quickVerifyBtn) quickVerifyBtn.onclick = openVerifyModal;

  document.querySelectorAll('[data-mitra-action]').forEach((btn) => {
    btn.onclick = () => {
      const order = state.orders.find((o) => o.id === btn.dataset.id);
      if (!order) return;
      order.status = btn.dataset.mitraAction === 'confirm' ? 'Dikonfirmasi' : 'Check-in Berhasil';
      saveState();
      render();
      showToast(`Pesanan ${order.id} diperbarui: ${order.status}`);
    };
  });

  document.querySelectorAll('[data-verify-partner]').forEach((btn) => {
    btn.onclick = () => {
      const p = state.partners.find((x) => x.id === btn.dataset.verifyPartner);
      if (!p) return;
      p.verified = !p.verified;
      saveState();
      render();
      showToast(`${p.name}: ${p.verified ? 'Terverifikasi' : 'Belum Terverifikasi'}`);
    };
  });

  const resetBtn = document.getElementById('btn-reset-demo');
  if (resetBtn) resetBtn.onclick = resetDemoData;

  const copyRefBtn = document.getElementById('btn-copy-referral');
  if (copyRefBtn) {
    copyRefBtn.onclick = () => {
      const code = document.getElementById('referral-code')?.textContent || 'GUNUNGIN-RANI26';
      navigator.clipboard?.writeText(code).catch(() => {});
      showToast(`Kode referral ${code} disalin.`);
    };
  }
}

render();

function hideSplash() {
  const splash = document.getElementById('splash-screen');
  if (!splash) return;
  setTimeout(() => {
    splash.classList.add('splash-hidden');
    setTimeout(() => splash.remove(), 450);
  }, 1600);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', hideSplash);
} else {
  hideSplash();
}
