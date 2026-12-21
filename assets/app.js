/**
 * Newboard POS & Back Office — Shared Core Config, Supabase Auth & Route Registry
 */
(function (window) {
  const SB_URL = 'https://brxwhppefkycvghjqklh.supabase.co';
  const SB_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyeHdocHBlZmt5Y3ZnaGpxa2xoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQwMzA4MzUsImV4cCI6MjA5OTYwNjgzNX0.aRymB9Fybz0UsiR8blMvun608m5EPxNk29UlF5PSjhg';

  const NAV_MODULES = [
    { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: 'layout-dashboard', group: 'utama', desc: 'Ringkasan omzet, stok & shortcut laporan' },
    { key: 'pos_kasir', label: 'POS Kasir', href: 'pos_kasir.html', icon: 'shopping-cart', group: 'kasir', desc: 'Transaksi penjualan, retur & cetak struk' },
    { key: 'pesanan_pending', label: 'Pesanan Pending', href: 'pesanan_pending.html', icon: 'inbox', group: 'kasir', desc: 'Input & pantau pesanan pengambilan luar POS' },
    { key: 'laporan', label: 'Pusat Laporan', href: 'laporan.html', icon: 'bar-chart-3', group: 'laporan', desc: '7 modul laporan keuangan, stok & retur' },
    { key: 'agen', label: 'Agen & Supplier', href: 'agen.html', icon: 'users', group: 'master', desc: 'Kontak agen, grosir, motoris & supplier' },
    { key: 'barang', label: 'Master Barang', href: 'barang.html', icon: 'package', group: 'master', desc: 'Produk jadi, bahan baku, konversi & HPP' },
    { key: 'harga_agen', label: 'Harga Khusus', href: 'harga_agen.html', icon: 'tags', group: 'master', desc: 'Setting harga khusus per agen & satuan' },
    { key: 'stok_masuk', label: 'Stok Masuk', href: 'stok_masuk.html', icon: 'arrow-down-to-line', group: 'inventori', desc: 'Penerimaan barang & retur ke supplier' },
    { key: 'stok_keluar_karyawan', label: 'Stok Keluar Bahan', href: 'stok_keluar_karyawan.html', icon: 'arrow-up-from-line', group: 'inventori', desc: 'Pemakaian bahan baku & produksi' },
    { key: 'stok_opname', label: 'Stok Opname', href: 'stok_opname.html', icon: 'clipboard-check', group: 'inventori', desc: 'Penyesuaian & audit stok fisik' },
    { key: 'buku_kas', label: 'Buku Kas', href: 'buku_kas.html', icon: 'book-open', group: 'keuangan', desc: 'Arus kas masuk, keluar & saldo harian' },
    { key: 'payroll', label: 'Payroll & Produksi', href: 'payroll.html', icon: 'wallet', group: 'keuangan', desc: 'Upah karyawan, packing, kasbon & slip gaji' },
    { key: 'kontrol_bon_supplier', label: 'Bon Supplier', href: 'kontrol_bon_supplier.html', icon: 'receipt', group: 'keuangan', desc: 'Kontrol hutang & pembayaran ke supplier' },
    { key: 'bayar_bon', label: 'Bayar Bon', href: 'bayar_bon.html', icon: 'credit-card', group: 'keuangan', desc: 'Terima pembayaran & cicilan bon agen' },
    { key: 'pengaturan', label: 'Pengaturan Toko', href: 'pengaturan.html', icon: 'settings', group: 'sistem', desc: 'Profil toko, struk, karyawan & armada' },
    { key: 'dashboard_karyawan', label: 'Portal Karyawan', href: 'dashboard_karyawan.html', icon: 'smartphone', group: 'karyawan', desc: 'Dashboard operasional mobile karyawan & driver' }
  ];

  const KARYAWAN_MODULES = [
    { key: 'dashboard_karyawan', label: 'Dashboard Karyawan', href: 'dashboard_karyawan.html', icon: 'layout-dashboard', desc: 'Menu utama operasional & riwayat kiriman' },
    { key: 'bon_karyawan', label: 'Bon Kirim', href: 'bon_karyawan.html', icon: 'shopping-bag', desc: 'Buat bon kirim / retur mobile & Bluetooth' },
    { key: 'laporan_karyawan', label: 'Laporan Kirim', href: 'laporan_karyawan.html', icon: 'truck', desc: 'Setor laporan pengiriman armada & biaya jalan' },
    { key: 'pesanan_pending', label: 'Pesanan Pending', href: 'pesanan_pending.html', icon: 'inbox', desc: 'Catat pengambilan barang di luar POS' },
    { key: 'stok_masuk_karyawan', label: 'Stok Masuk', href: 'stok_masuk_karyawan.html', icon: 'arrow-down-to-line', desc: 'Input penerimaan barang gudang mobile' },
    { key: 'stok_keluar_karyawan', label: 'Stok Keluar', href: 'stok_keluar_karyawan.html', icon: 'arrow-up-from-line', desc: 'Pengeluaran bahan baku produksi' },
    { key: 'stok_opname', label: 'Stok Opname', href: 'stok_opname.html', icon: 'clipboard-check', desc: 'Hitung & sesuaikan stok fisik gudang' },
    { key: 'buku_kas_karyawan', label: 'Buku Kas', href: 'buku_kas_karyawan.html', icon: 'book-open', desc: 'Catatan kas masuk & keluar operasional' },
    { key: 'payroll_karyawan', label: 'Payroll', href: 'payroll_karyawan.html', icon: 'wallet', desc: 'Input hasil produksi & cetak slip gaji' }
  ];

  const REPORT_SHORTCUTS = [
    {
      tab: 'salesHarian',
      title: 'Sales Harian',
      subtitle: 'Rekap tunai (cash), transfer & invoice harian',
      icon: 'banknote',
      accent: 'var(--mint)',
      href: 'laporan.html?tab=salesHarian'
    },
    {
      tab: 'labaRugi',
      title: 'Laba Rugi & HPP',
      subtitle: 'Omzet penjualan, modal per bal & audit item',
      icon: 'trending-up',
      accent: 'var(--soft)',
      href: 'laporan.html?tab=labaRugi'
    },
    {
      tab: 'returKirimAmbil',
      title: 'Retur & Kontrol',
      subtitle: 'Early warning retur agen & retur supplier',
      icon: 'refresh-cw',
      accent: 'var(--beige)',
      href: 'laporan.html?tab=returKirimAmbil'
    },
    {
      tab: 'penerimaan',
      title: 'Penerimaan Barang',
      subtitle: 'Rekap nota PB masuk & total pembelian',
      icon: 'package-plus',
      accent: 'var(--soft)',
      href: 'laporan.html?tab=penerimaan'
    },
    {
      tab: 'kartuStok',
      title: 'Kartu Stok',
      subtitle: 'Saldo awal, mutasi masuk/keluar & stok akhir',
      icon: 'clipboard-list',
      accent: 'var(--mint)',
      href: 'laporan.html?tab=kartuStok'
    },
    {
      tab: 'laporanDriver',
      title: 'Laporan Driver',
      subtitle: 'Setoran armada, uang jalan, BBM & bongkar',
      icon: 'truck',
      accent: 'var(--beige)',
      href: 'laporan.html?tab=laporanDriver'
    },
    {
      tab: 'bahanBaku',
      title: 'Monitoring Bahan',
      subtitle: 'Pengeluaran bahan baku produksi & sisa unit',
      icon: 'cog',
      accent: 'var(--soft)',
      href: 'laporan.html?tab=bahanBaku'
    }
  ];

  function createSupabaseClient() {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      return null;
    }
    return window.supabase.createClient(SB_URL, SB_KEY);
  }

  function formatRp(val) {
    return 'Rp ' + Math.round(Number(val || 0)).toLocaleString('id-ID');
  }

  function getInitials(name) {
    if (!name) return 'NB';
    const parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureToastContainer() {
    let container = document.getElementById('app-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'app-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(title, subtitle, accentColor) {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span style="width:10px;height:10px;border-radius:50%;flex-shrink:0;background:${accentColor || 'var(--mint)'};box-shadow:0 0 10px ${accentColor || 'var(--mint)'}"></span>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;line-height:1.3">${escapeHtml(title)}</div>
        ${subtitle ? `<div style="font-size:11px;color:#b8d1c7;margin-top:2px;line-height:1.35">${escapeHtml(subtitle)}</div>` : ''}
      </div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all .25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  const SHELL_CACHE_KEY = 'newboard_shell_cache_v1';

  function getPageCache(key) {
    try {
      const raw = sessionStorage.getItem('newboard_page_' + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setPageCache(key, data) {
    try {
      sessionStorage.setItem('newboard_page_' + key, JSON.stringify(data));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function saveShellCache(shell) {
    try {
      sessionStorage.setItem(SHELL_CACHE_KEY, JSON.stringify(shell));
    } catch (e) {
      // ignore
    }
  }

  function clearAllAppCache() {
    try {
      Object.keys(sessionStorage).forEach((k) => {
        if (k.startsWith('newboard_')) sessionStorage.removeItem(k);
      });
    } catch (e) {
      // ignore
    }
  }

  function applyShellToDom(shell, onLogout) {
    if (!shell) return;
    const nameEl = document.getElementById('store-name-top');
    const addrEl = document.getElementById('store-addr-top');
    const logoEl = document.getElementById('store-logo-box');
    const userPill = document.getElementById('user-pill');

    if (nameEl && shell.storeName) nameEl.textContent = shell.storeName;
    if (addrEl && shell.storeAddr) addrEl.textContent = shell.storeAddr;
    if (logoEl && shell.logoUrl) {
      logoEl.innerHTML = `<img src="${escapeHtml(shell.logoUrl)}" alt="Logo" class="w-full h-full object-contain">`;
    }
    if (userPill && shell.userName) {
      userPill.innerHTML = `
        <div class="av w-7 h-7 text-[10px]" style="background:var(--mint)">${escapeHtml(getInitials(shell.userName))}</div>
        <div class="leading-tight pr-1 hidden sm:block">
          <div class="text-[12px] font-semibold">${escapeHtml(shell.userName)}</div>
          <div class="text-[10px]" style="color:var(--ts)">${escapeHtml(shell.userRole || 'Admin')}</div>
        </div>
        <button type="button" id="top-logout-btn" class="w-7 h-7 rounded-full grid place-items-center hover:bg-[#eaf0ed] transition" title="Keluar">
          <i data-lucide="log-out" class="w-3.5 h-3.5" style="color:var(--ts)"></i>
        </button>
      `;
      const topLogoutBtn = document.getElementById('top-logout-btn');
      if (topLogoutBtn) {
        topLogoutBtn.addEventListener('click', () => {
          if (typeof onLogout === 'function') onLogout();
          else logoutSupabase();
        });
      }
    }
  }

  function hydrateShellFromCache(onLogout) {
    try {
      const raw = sessionStorage.getItem(SHELL_CACHE_KEY);
      if (!raw) return null;
      const shell = JSON.parse(raw);
      applyShellToDom(shell, onLogout);
      return shell;
    } catch (e) {
      return null;
    }
  }

  async function requireAuthContext(client) {
    const sb = client || createSupabaseClient();
    if (!sb) throw new Error('Supabase SDK gagal dimuat.');

    const { data: sessionData } = await sb.auth.getSession();
    if (!sessionData?.session) {
      clearAllAppCache();
      window.location.replace('index.html');
      return null;
    }

    const user = sessionData.session.user;
    const { data: profile } = await sb
      .from('profiles')
      .select('toko_id, nama_lengkap, role')
      .eq('id', user.id)
      .maybeSingle();

    const tokoId = profile?.toko_id || null;
    let toko = null;
    if (tokoId) {
      const { data: tokoRes } = await sb.from('toko').select('*').eq('id', tokoId).maybeSingle();
      toko = tokoRes || null;
    }

    const resolvedProfile = profile || {
      toko_id: null,
      nama_lengkap: user.user_metadata?.nama_lengkap || user.email?.split('@')[0] || 'User',
      role: 'Admin'
    };

    const shell = {
      tokoId,
      storeName: toko?.nama_toko || 'PosApp Toko',
      storeAddr: toko?.alamat || 'Pusat Kontrol Kasir, Back Office & Laporan',
      logoUrl: toko?.logo_url || '',
      userName: resolvedProfile.nama_lengkap || user.email || 'User',
      userRole: resolvedProfile.role || 'Admin'
    };
    saveShellCache(shell);

    return {
      sb,
      session: sessionData.session,
      user,
      profile: resolvedProfile,
      toko,
      shell
    };
  }

  async function logoutSupabase(client) {
    const sb = client || createSupabaseClient();
    clearAllAppCache();
    try {
      if (sb) await sb.auth.signOut();
    } catch (e) {
      // ignore signOut errors on offline
    }
    window.location.replace('index.html');
  }

  function renderSidebar(activeKey, onLogout, mode = 'admin') {
    const aside = document.getElementById('app-sidebar');
    if (!aside) return;

    const isKaryawanMode = mode === 'karyawan';
    const primaryModules = isKaryawanMode
      ? KARYAWAN_MODULES
      : [
          'dashboard',
          'pos_kasir',
          'laporan',
          'agen',
          'barang',
          'harga_agen',
          'stok_masuk',
          'buku_kas',
          'payroll',
          'pengaturan'
        ]
          .map((k) => NAV_MODULES.find((m) => m.key === k))
          .filter(Boolean);

    const homeHref = isKaryawanMode ? 'dashboard_karyawan.html' : 'dashboard.html';

    aside.innerHTML = `
      <a href="${homeHref}" class="w-11 h-11 rounded-2xl grid place-items-center mb-1.5 transition hover:scale-105 flex-shrink-0" style="background:var(--mint);color:var(--dg)" title="${isKaryawanMode ? 'Dashboard Karyawan' : 'Dashboard POS'}">
        <i data-lucide="store" class="w-5 h-5"></i>
      </a>
      <nav class="flex flex-col items-center gap-1 w-full py-1" aria-label="Navigasi Utama POS">
        ${primaryModules
          .map((m) => {
            const isActive = m.key === activeKey;
            return `
              <a href="${m.href}"
                 class="nav ${isActive ? 'active' : ''}"
                 data-tip="${escapeHtml(m.label)}"
                 aria-label="${escapeHtml(m.label)}"
                 ${isActive ? 'aria-current="page"' : ''}>
                <i data-lucide="${m.icon}" class="w-5 h-5"></i>
              </a>
            `;
          })
          .join('')}
      </nav>
      <button type="button" id="sidebar-logout-btn" class="nav" data-tip="Keluar" aria-label="Keluar">
        <i data-lucide="log-out" class="w-5 h-5"></i>
      </button>
    `;

    const logoutBtn = document.getElementById('sidebar-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (typeof onLogout === 'function') onLogout();
        else logoutSupabase();
      });
    }
  }

  function mountWorkspaceShell({ activeKey, pageBadge, pageSubtitle, mode = 'admin', onLogout }) {
    renderSidebar(activeKey, onLogout, mode);
    const isKaryawanMode = mode === 'karyawan';
    const moduleList = isKaryawanMode ? KARYAWAN_MODULES : NAV_MODULES;
    const quickActionHref = isKaryawanMode ? 'bon_karyawan.html' : 'pos_kasir.html';
    const quickActionLabel = isKaryawanMode ? 'Bon Kirim' : 'POS Kasir';
    const quickActionIcon = isKaryawanMode ? 'shopping-bag' : 'shopping-cart';

    const topbar = document.getElementById('app-topbar');
    if (topbar) {
      topbar.innerHTML = `
        <div class="card-static px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div id="store-logo-box" class="w-9 h-9 rounded-xl grid place-items-center overflow-hidden flex-shrink-0" style="background:var(--soft);color:var(--dg)">
              <i data-lucide="store" class="w-4 h-4"></i>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span id="store-name-top" class="text-[14px] font-semibold truncate">PosApp Toko</span>
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full hidden sm:inline-block" style="background:var(--soft);color:var(--dg)">${escapeHtml(pageBadge || 'Workspace')}</span>
              </div>
              <div id="store-addr-top" class="text-[11px] truncate" style="color:var(--ts)">${escapeHtml(pageSubtitle || 'Pusat Kontrol Kasir, Back Office & Laporan')}</div>
            </div>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            <span id="net-pill" class="text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5" style="background:var(--soft);color:var(--dg)">
              <span id="net-dot" class="w-2 h-2 rounded-full" style="background:#10b981"></span>
              <span id="net-text">Online</span>
            </span>

            <button type="button" id="open-modules-btn" class="btn text-[12px] px-3.5 py-1.5" style="background:#eef2f0;color:var(--tp)">
              <i data-lucide="grid" class="w-3.5 h-3.5"></i>
              <span>Semua Menu</span>
            </button>

            <a href="${quickActionHref}" class="btn text-[12px] px-4 py-1.5" style="background:var(--dg);color:#fff">
              <i data-lucide="${quickActionIcon}" class="w-3.5 h-3.5"></i>
              <span>${quickActionLabel}</span>
            </a>

            <div id="user-pill" class="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-full border border-[#e6ede9] bg-[#f9fbfa]">
              <div class="av w-7 h-7 text-[10px]" style="background:var(--mint)">..</div>
              <span class="text-[12px] font-medium pr-1">Memuat...</span>
            </div>
          </div>
        </div>
      `;
    }

    let modal = document.getElementById('modules-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'modules-modal';
      modal.className = 'modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'modules-modal-title');
      modal.innerHTML = `
        <div class="card-static w-full max-w-2xl p-6 max-h-[88vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 id="modules-modal-title" class="text-[18px] font-semibold">${isKaryawanMode ? 'Menu Operasional Karyawan' : 'Semua Halaman POS & Back Office'}</h3>
              <p class="text-[12px]" style="color:var(--ts)">Pilih modul untuk langsung berpindah halaman</p>
            </div>
            <button type="button" id="close-modules-modal" class="w-8 h-8 rounded-full grid place-items-center hover:bg-[#eef2f0] transition">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div id="all-modules-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const openBtn = document.getElementById('open-modules-btn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        const grid = document.getElementById('all-modules-grid');
        if (grid) {
          grid.innerHTML = moduleList.map((m) => `
            <a href="${m.href}" class="flex items-center gap-3 p-3 rounded-2xl border ${m.key === activeKey ? 'border-[#0D2B24] bg-[#f4fbf7]' : 'border-[#e6ede9]'} hover:border-[#0D2B24] hover:bg-[#f7faf8] transition">
              <div class="w-10 h-10 rounded-xl grid place-items-center flex-shrink-0" style="background:var(--soft);color:var(--dg)">
                <i data-lucide="${m.icon}" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <div class="text-[13px] font-semibold" style="color:var(--tp)">${escapeHtml(m.label)}</div>
                <div class="text-[11px] truncate" style="color:var(--ts)">${escapeHtml(m.desc)}</div>
              </div>
            </a>
          `).join('');
        }
        modal.classList.remove('hidden');
        if (window.lucide) window.lucide.createIcons();
      });
    }

    const closeBtn = document.getElementById('close-modules-modal');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    function syncNet() {
      const pill = document.getElementById('net-pill');
      const dot = document.getElementById('net-dot');
      const txt = document.getElementById('net-text');
      if (!pill || !dot || !txt) return;
      if (navigator.onLine) {
        pill.style.background = 'var(--soft)';
        pill.style.color = 'var(--dg)';
        dot.style.background = '#10b981';
        txt.textContent = 'Online';
      } else {
        pill.style.background = '#fdf0ea';
        pill.style.color = '#9a3b1b';
        dot.style.background = '#ef4444';
        txt.textContent = 'Offline';
      }
    }
    syncNet();
    window.addEventListener('online', syncNet);
    window.addEventListener('offline', syncNet);

    hydrateShellFromCache(onLogout);
    if (window.lucide) window.lucide.createIcons();
  }

  window.NewboardApp = {
    SB_URL,
    SB_KEY,
    NAV_MODULES,
    KARYAWAN_MODULES,
    REPORT_SHORTCUTS,
    createSupabaseClient,
    formatRp,
    getInitials,
    escapeHtml,
    showToast,
    getPageCache,
    setPageCache,
    applyShellToDom,
    hydrateShellFromCache,
    mountWorkspaceShell,
    requireAuthContext,
    logoutSupabase,
    renderSidebar
  };
})(window);
