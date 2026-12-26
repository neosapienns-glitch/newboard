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
    { key: 'stok_opname', label: 'Stok Opname', href: 'stok_opname.html', icon: 'clipboard-check', group: 'inventori', desc: 'Penyesuaian & audit stok fisik' },
    { key: 'buku_kas', label: 'Buku Kas', href: 'buku_kas.html', icon: 'book-open', group: 'keuangan', desc: 'Arus kas masuk, keluar & saldo harian' },
    { key: 'kontrol_bon_supplier', label: 'Bon Supplier', href: 'kontrol_bon_supplier.html', icon: 'receipt', group: 'keuangan', desc: 'Kontrol hutang & pembayaran ke supplier' },
    { key: 'bayar_bon', label: 'Bayar Bon', href: 'bayar_bon.html', icon: 'credit-card', group: 'keuangan', desc: 'Terima pembayaran & cicilan bon agen' },
    { key: 'pengaturan', label: 'Pengaturan Toko', href: 'pengaturan.html', icon: 'settings', group: 'sistem', desc: 'Profil toko, struk, karyawan & armada' },
    { key: 'dashboard_karyawan', label: 'Portal Karyawan', href: 'dashboard_karyawan.html', available: false, icon: 'smartphone', group: 'karyawan', desc: 'Halaman belum tersedia' }
  ];

  const KARYAWAN_MODULES = [
    { key: 'dashboard_karyawan', label: 'Dashboard Karyawan', href: 'dashboard_karyawan.html', available: false, icon: 'layout-dashboard', desc: 'Halaman belum tersedia' },
    { key: 'bon_karyawan', label: 'Bon Kirim', href: 'bon_karyawan.html', icon: 'shopping-bag', desc: 'Buat bon kirim / retur mobile & Bluetooth' },
    { key: 'laporan_karyawan', label: 'Laporan Kirim', href: 'laporan_karyawan.html', available: false, icon: 'truck', desc: 'Halaman belum tersedia' },
    { key: 'pesanan_pending', label: 'Pesanan Pending', href: 'pesanan_pending.html', icon: 'inbox', desc: 'Catat pengambilan barang di luar POS' },
    { key: 'stok_masuk_karyawan', label: 'Stok Masuk', href: 'stok_masuk_karyawan.html', available: false, icon: 'arrow-down-to-line', desc: 'Halaman belum tersedia' },
    { key: 'stok_opname', label: 'Stok Opname', href: 'stok_opname.html', icon: 'clipboard-check', desc: 'Hitung & sesuaikan stok fisik gudang' },
    { key: 'buku_kas_karyawan', label: 'Buku Kas', href: 'buku_kas_karyawan.html', available: false, icon: 'book-open', desc: 'Halaman belum tersedia' },
  ];

  let disabledMenus = new Set();
  let workspaceNavigation = null;
  const menuKey = (value) => String(value || '').trim().toLowerCase().replace(/\s+/g, '_').replace(/\.html$/, '');
  const menuEnabled = (key) => !disabledMenus.has(menuKey(key));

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
  let verifiedCacheScope = null;

  function getPageCache(key) {
    if (!verifiedCacheScope) return null;
    try {
      const raw = sessionStorage.getItem('newboard_page_' + verifiedCacheScope + '_' + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setPageCache(key, data) {
    if (!verifiedCacheScope) return;
    try {
      sessionStorage.setItem('newboard_page_' + verifiedCacheScope + '_' + key, JSON.stringify(data));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function saveShellCache(shell) {
    if (!verifiedCacheScope) return;
    try {
      sessionStorage.setItem(SHELL_CACHE_KEY + '_' + verifiedCacheScope, JSON.stringify(shell));
    } catch (e) {
      // ignore
    }
  }

  function clearAllAppCache() {
    verifiedCacheScope = null;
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
    if (!verifiedCacheScope) return null;
    try {
      const raw = sessionStorage.getItem(SHELL_CACHE_KEY + '_' + verifiedCacheScope);
      if (!raw) return null;
      const shell = JSON.parse(raw);
      applyShellToDom(shell, onLogout);
      return shell;
    } catch (e) {
      return null;
    }
  }

  async function checkedQuery(query) {
    const result = await query;
    if (result.error) throw new Error(result.error.message || 'Operasi Supabase gagal.');
    return result.data;
  }

  async function fetchStoreRows(client, table, tokoId, filters = []) {
    if (!tokoId) throw new Error('ID toko tidak tersedia.');
    const rows = [];
    const pageSize = 500;
    for (let offset = 0; ; offset += pageSize) {
      let query = client.from(table).select('*').eq('toko_id', tokoId);
      for (const [column, value] of filters) query = query.eq(column, value);
      const page = await checkedQuery(query.order('id').range(offset, offset + pageSize - 1));
      if (!Array.isArray(page)) throw new Error('Respons data tidak valid.');
      rows.push(...page);
      if (page.length < pageSize) return rows;
    }
  }

  function createWriteGuard() {
    return {
      attempted: false,
      needsReview: false,
      async write(query) {
        this.attempted = true;
        return checkedQuery(query);
      },
      failureMessage(error) {
        this.needsReview = this.attempted;
        const detail = error?.message || 'Operasi gagal.';
        return this.needsReview
          ? `Penyimpanan mungkin sudah sebagian berhasil. Periksa data sebelum mengulang. ${detail}`
          : detail;
      }
    };
  }

  // Bandingkan nilai lama agar perubahan bersamaan tidak tertimpa.
  async function adjustStoreNumber(client, guard, table, id, tokoId, column, change, expected) {
    if (!id || !tokoId || !Number.isFinite(change)) throw new Error('Data penyesuaian tidak valid.');
    const row = await checkedQuery(client.from(table).select(`id,${column}`)
      .eq('id', id).eq('toko_id', tokoId).maybeSingle());
    if (!row) throw new Error('Data toko tidak ditemukan atau akses ditolak.');
    const raw = row[column];
    const current = Number(raw ?? 0);
    const next = current + change;
    if (!Number.isFinite(current) || !Number.isFinite(next)) throw new Error('Nilai penyesuaian tidak valid.');
    if (expected !== undefined && current !== Number(expected)) throw new Error('Saldo berubah. Muat ulang data.');
    let query = client.from(table).update({ [column]: next }).eq('id', id).eq('toko_id', tokoId);
    query = raw == null ? query.is(column, null) : query.eq(column, raw);
    const updated = await guard.write(query.select('id').maybeSingle());
    if (!updated) throw new Error('Data berubah atau akses ditolak. Muat ulang data.');
    return next;
  }

  function showDataWarning(message) {
    let banner = document.getElementById('newboard-data-warning');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'newboard-data-warning';
      banner.setAttribute('role', 'alert');
      banner.style.cssText = 'padding:12px 16px;background:#fff1dc;color:#743d10;font:14px system-ui;position:relative;z-index:10';
      document.body.prepend(banner);
    }
    banner.textContent = message;
  }

  function showAccessBlocked(message, client) {
    clearAllAppCache();
    const panel = document.createElement('main');
    panel.style.cssText = 'min-height:100vh;display:grid;place-content:center;gap:16px;padding:24px;background:#f4f7f5;color:#17372c;font:16px system-ui';
    const notice = document.createElement('p');
    notice.setAttribute('role', 'alert');
    notice.textContent = message;
    const retry = document.createElement('button');
    retry.textContent = 'Coba lagi';
    retry.addEventListener('click', () => window.location.reload());
    const logout = document.createElement('button');
    logout.textContent = 'Keluar';
    logout.addEventListener('click', () => logoutSupabase(client));
    panel.append(notice, retry, logout);
    document.body.replaceChildren(panel);
  }

  async function getSuperadminProfile(client) {
    if (!client) throw new Error('Supabase SDK gagal dimuat.');
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    const userId = sessionData?.session?.user?.id;
    if (!userId) return null;
    const { data: profile, error } = await client.from('profiles')
      .select('role, nama_lengkap').eq('id', userId).maybeSingle();
    if (error) throw error;
    return String(profile?.role || '').trim().toLowerCase() === 'superadmin' ? profile : null;
  }

  async function requireAuthContext(client) {
    const sb = client || createSupabaseClient();
    if (!sb) throw new Error('Supabase SDK gagal dimuat.');

    const { data: sessionData, error: sessionError } = await sb.auth.getSession();
    if (sessionError) {
      showAccessBlocked('Sesi tidak dapat diperiksa. Silakan coba lagi.', sb);
      return null;
    }
    if (!sessionData?.session) {
      clearAllAppCache();
      window.location.replace('index.html');
      return null;
    }

    const user = sessionData.session.user;
    if (!user?.id) {
      showAccessBlocked('Sesi pengguna tidak valid.', sb);
      return null;
    }
    const { data: profile, error: profileError } = await sb
      .from('profiles')
      .select('toko_id, nama_lengkap, role')
      .eq('id', user.id)
      .maybeSingle();

    if (profileError || !profile?.toko_id || !String(profile.role || '').trim()) {
      showAccessBlocked('Profil atau toko belum dapat diverifikasi. Hubungi administrator jika masalah berlanjut.', sb);
      return null;
    }
    const tokoId = profile.toko_id;
    let toko = null;
    if (tokoId) {
      const { data: tokoRes, error: tokoError } = await sb.from('toko').select('*').eq('id', tokoId).maybeSingle();
      if (tokoError || !tokoRes || tokoRes.is_active === false) {
        showAccessBlocked('Toko tidak aktif atau belum dapat diverifikasi. Hubungi administrator.', sb);
        return null;
      }
      toko = tokoRes || null;
    }

    const resolvedProfile = profile;
    const role = String(profile.role).trim().toLowerCase();
    if (!['owner', 'admin', 'superadmin', 'karyawan'].includes(role)) {
      showAccessBlocked('Peran pengguna tidak dikenali. Hubungi administrator.', sb);
      return null;
    }
    if (String(profile.role).trim().toLowerCase() !== 'superadmin') {
      const { data: permissions, error: permissionError } = await sb.from('store_page_permissions')
        .select('page_id, is_active').eq('store_id', tokoId);
      if (permissionError) {
        showAccessBlocked('Pengaturan menu toko gagal diperiksa. Silakan coba lagi.', sb);
        return null;
      }
      disabledMenus = new Set((permissions || []).filter((p) => p.is_active === false).map((p) => menuKey(p.page_id)));
    } else {
      disabledMenus = new Set();
    }
    const pageKey = menuKey(window.location.pathname.split('/').pop());
    if (role === 'karyawan' && !KARYAWAN_MODULES.some((m) => m.key === pageKey && m.available !== false)) {
      const fallback = KARYAWAN_MODULES.find((m) => m.available !== false && menuEnabled(m.key));
      if (fallback) window.location.replace(fallback.href);
      else showAccessBlocked('Tidak ada menu karyawan yang aktif. Hubungi administrator.', sb);
      return null;
    }
    if (!menuEnabled(pageKey)) {
      const modules = role === 'karyawan' ? KARYAWAN_MODULES : NAV_MODULES;
      const fallback = modules.find((m) => m.available !== false && menuEnabled(m.key));
      if (fallback) window.location.replace(fallback.href);
      else showAccessBlocked('Tidak ada menu aktif untuk toko ini. Hubungi administrator.', sb);
      return null;
    }
    if (workspaceNavigation) {
      if (role === 'karyawan') workspaceNavigation.mode = 'karyawan';
      renderSidebar(workspaceNavigation.activeKey, workspaceNavigation.onLogout, workspaceNavigation.mode);
      const quickAction = document.getElementById('workspace-quick-action');
      if (quickAction) {
        const staffMode = workspaceNavigation.mode === 'karyawan';
        quickAction.hidden = !menuEnabled(staffMode ? 'bon_karyawan' : 'pos_kasir');
        quickAction.style.display = quickAction.hidden ? 'none' : '';
        quickAction.href = staffMode ? 'bon_karyawan.html' : 'pos_kasir.html';
        quickAction.querySelector('span').textContent = staffMode ? 'Bon Kirim' : 'POS Kasir';
      }
      if (window.lucide) window.lucide.createIcons();
    }
    verifiedCacheScope = encodeURIComponent(user.id) + '_' + encodeURIComponent(tokoId);

    const shell = {
      tokoId,
      storeName: toko?.nama_toko || 'PosApp Toko',
      storeAddr: toko?.alamat || 'Pusat Kontrol Kasir, Back Office & Laporan',
      logoUrl: toko?.logo_url || '',
      userName: resolvedProfile.nama_lengkap || user.email || 'User',
      userRole: resolvedProfile.role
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
          'pengaturan'
        ]
          .map((k) => NAV_MODULES.find((m) => m.key === k))
          .filter(Boolean);

    const homeModules = isKaryawanMode ? KARYAWAN_MODULES : NAV_MODULES;
    const homeHref = (homeModules.find((m) => m.key === (isKaryawanMode ? 'bon_karyawan' : 'dashboard') && menuEnabled(m.key)) ||
      homeModules.find((m) => m.available !== false && menuEnabled(m.key)))?.href || 'index.html';

    aside.innerHTML = `
      <a href="${homeHref}" class="w-11 h-11 rounded-2xl grid place-items-center mb-1.5 transition hover:scale-105 flex-shrink-0" style="background:var(--mint);color:var(--dg)" title="${isKaryawanMode ? 'Dashboard Karyawan' : 'Dashboard POS'}">
        <i data-lucide="store" class="w-5 h-5"></i>
      </a>
      <nav class="flex flex-col items-center gap-1 w-full py-1" aria-label="Navigasi Utama POS">
        ${primaryModules.filter((m) => menuEnabled(m.key))
          .map((m) => {
            const isActive = m.key === activeKey;
            if (m.available === false) {
              return `<span class="nav opacity-50" aria-disabled="true" aria-label="${escapeHtml(m.label)} belum tersedia" title="${escapeHtml(m.label)} belum tersedia"><i data-lucide="${m.icon}" class="w-5 h-5"></i></span>`;
            }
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
    workspaceNavigation = { activeKey, onLogout, mode };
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
            <button type="button" id="app-sidebar-toggle" class="app-sidebar-toggle" aria-label="Sembunyikan navigasi" aria-expanded="true" aria-controls="app-sidebar" title="Sembunyikan navigasi">
              <i data-lucide="menu" class="w-5 h-5" aria-hidden="true"></i>
            </button>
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

            <a id="workspace-quick-action" href="${quickActionHref}" class="btn text-[12px] px-4 py-1.5" style="background:var(--dg);color:#fff">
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

    const sidebarToggle = document.getElementById('app-sidebar-toggle');
    const sidebarHidden = localStorage.getItem('newboard-sidebar-hidden') === 'true';
    document.body.classList.toggle('sidebar-hidden', sidebarHidden);
    if (sidebarToggle) {
      sidebarToggle.setAttribute('aria-expanded', String(!sidebarHidden));
      sidebarToggle.setAttribute('aria-label', sidebarHidden ? 'Tampilkan navigasi' : 'Sembunyikan navigasi');
      sidebarToggle.title = sidebarHidden ? 'Tampilkan navigasi' : 'Sembunyikan navigasi';
      sidebarToggle.addEventListener('click', () => {
        const isHidden = document.body.classList.toggle('sidebar-hidden');
        localStorage.setItem('newboard-sidebar-hidden', String(isHidden));
        sidebarToggle.setAttribute('aria-expanded', String(!isHidden));
        sidebarToggle.setAttribute('aria-label', isHidden ? 'Tampilkan navigasi' : 'Sembunyikan navigasi');
        sidebarToggle.title = isHidden ? 'Tampilkan navigasi' : 'Sembunyikan navigasi';
      });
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
          const visibleModules = workspaceNavigation?.mode === 'karyawan' ? KARYAWAN_MODULES : moduleList;
          grid.innerHTML = visibleModules.filter((m) => menuEnabled(m.key)).map((m) => `
            <${m.available === false ? 'div aria-disabled="true"' : `a href="${m.href}"`} class="flex items-center gap-3 p-3 rounded-2xl border ${m.available === false ? 'opacity-60' : m.key === activeKey ? 'border-[#0D2B24] bg-[#f4fbf7]' : 'border-[#e6ede9] hover:border-[#0D2B24] hover:bg-[#f7faf8]'} transition">
              <div class="w-10 h-10 rounded-xl grid place-items-center flex-shrink-0" style="background:var(--soft);color:var(--dg)">
                <i data-lucide="${m.icon}" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <div class="text-[13px] font-semibold" style="color:var(--tp)">${escapeHtml(m.label)}</div>
                <div class="text-[11px] truncate" style="color:var(--ts)">${escapeHtml(m.desc)}</div>
              </div>
            </${m.available === false ? 'div' : 'a'}>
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
    checkedQuery,
    fetchStoreRows,
    createWriteGuard,
    adjustStoreNumber,
    getSuperadminProfile,
    showAccessBlocked,
    showDataWarning,
    logoutSupabase,
    renderSidebar
  };
})(window);
