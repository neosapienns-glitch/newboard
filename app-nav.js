/**
 * app-nav.js — Pondasi Navigasi Terpadu untuk seluruh halaman POS Kasir & Back Office
 * Otomatis menyamakan isi sidebar di semua halaman legacy yang masih memuat <script src="app-nav.js"></script>.
 */
(function () {
  const MENU_SECTIONS = [
    {
      heading: 'UTAMA & KASIR',
      items: [
        { href: 'dashboard.html', label: '📊 Dashboard' },
        { href: 'pos_kasir.html', label: '🛒 POS Kasir' },
        { href: 'pesanan_pending.html', label: '📥 Pesanan Pending' }
      ]
    },
    {
      heading: 'MASTER & INVENTORI',
      items: [
        { href: 'agen.html', label: '👥 Master Agen & Supplier' },
        { href: 'barang.html', label: '📦 Master Barang' },
        { href: 'harga_agen.html', label: '🏷️ Setting Harga Khusus' },
        { href: 'stok_masuk.html', label: '📥 Stok Masuk' },
        { href: 'stok_opname.html', label: '🧮 Stok Opname' }
      ]
    },
    {
      heading: 'LAPORAN & KEUANGAN',
      items: [
        { href: 'laporan.html', label: '📈 Pusat Laporan' },
        { href: 'buku_kas.html', label: '📖 Buku Kas' },
        { href: 'kontrol_bon_supplier.html', label: '📉 Kontrol Bon Supplier' },
        { href: 'bayar_bon.html', label: '💳 Bayar Bon Agen' }
      ]
    },
    {
      heading: 'SISTEM & KARYAWAN',
      items: [
        { href: 'dashboard_karyawan.html', label: '🪪 Portal Karyawan', available: false },
        { href: 'pengaturan.html', label: '⚙️ Pengaturan Toko' },
        { href: 'superadmin.html', label: '🛡️ Panel Superadmin' }
      ]
    }
  ];

  function getCurrentFilename() {
    const path = window.location.pathname || '';
    const file = path.split('/').pop() || 'dashboard.html';
    return file.split('?')[0].toLowerCase();
  }

  function enhanceLegacySidebar() {
    const navMenu = document.querySelector('#sidebar .nav-menu');
    if (!navMenu) return;

    const currentFile = getCurrentFilename();
    navMenu.innerHTML = MENU_SECTIONS.map((section) => {
      const linksHtml = section.items
        .map((item) => {
          if (item.available === false) return `<span class="nav-item opacity-60" aria-disabled="true">${item.label} · Belum tersedia</span>`;
          const isActive = item.href.toLowerCase() === currentFile;
          return `<a href="${item.href}" class="nav-item${isActive ? ' active' : ''}">${item.label}</a>`;
        })
        .join('');
      return `
        <div style="padding:10px 20px 4px;font-size:10px;font-weight:700;letter-spacing:.06em;color:var(--text-muted,#888);opacity:.85;">
          ${section.heading}
        </div>
        ${linksHtml}
      `;
    }).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceLegacySidebar);
  } else {
    enhanceLegacySidebar();
  }
})();
