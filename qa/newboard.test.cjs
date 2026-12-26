// Pemeriksaan lokal tanpa jaringan atau akses database. Jalankan dengan node --test qa/newboard.test.cjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html')).sort();
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

for (const file of ['app-nav.js', 'assets/app.js']) {
  test(`Sintaks JavaScript ${file}`, () => {
    assert.doesNotThrow(() => new vm.Script(read(file), { filename: file }));
  });
}

for (const page of pages) {
  test(`Sintaks skrip inline ${page}`, () => {
    const scripts = [...read(page).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
    for (const [index, [, attrs, body]] of scripts.entries()) {
      if (/\bsrc\s*=/i.test(attrs) || /\btype\s*=\s*["'](?:application\/json|application\/ld\+json|module)["']/i.test(attrs)) continue;
      assert.doesNotThrow(() => new vm.Script(body, { filename: `${page}:script-${index + 1}` }));
    }
  });
}

test('Utilitas format dan escaping bersama', () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const app = context.window.NewboardApp;
  assert.equal(app.escapeHtml('<a title="x">&\''), '&lt;a title=&quot;x&quot;&gt;&amp;&#39;');
  assert.equal(app.escapeHtml(null), '');
  assert.equal(app.getInitials('Budi Santoso'), 'BS');
  assert.equal(app.getInitials(''), 'NB');
  assert.equal(app.formatRp(12500), 'Rp 12.500');
});

test('Tujuan navigasi aktif tersedia di root', () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const app = context.window.NewboardApp;
  const missing = [...new Set([...app.NAV_MODULES, ...app.KARYAWAN_MODULES].filter(item => item.available !== false)
    .map(item => item.href).filter(href => !fs.existsSync(path.join(root, href))))];
  assert.deepEqual(missing, [], 'Navigasi aktif memuat tujuan yang tidak tersedia');
});

test('Profil kosong atau gagal tidak mendapat konteks akses', async () => {
  for (const result of [{ data: null, error: null }, { data: null, error: new Error('gagal') },
    { data: { toko_id: 'toko', role: '' }, error: null }]) {
    let blocked = false;
    const element = () => ({ style: {}, setAttribute() {}, addEventListener() {}, append() {} });
    const context = {
      window: {},
      sessionStorage: {},
      document: { createElement: element, body: { replaceChildren() { blocked = true; } } }
    };
    vm.runInNewContext(read('assets/app.js'), context);
    const client = {
      auth: { getSession: async () => ({ data: { session: { user: { id: 'user' } } } }) },
      from: () => ({ select() { return this; }, eq() { return this; }, maybeSingle: async () => result })
    };
    assert.equal(await context.window.NewboardApp.requireAuthContext(client), null);
    assert.equal(blocked, true);
  }
});

test('Akses superadmin memerlukan peran yang sesuai', async () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const app = context.window.NewboardApp;
  for (const role of ['Admin', '', 'superadmin']) {
    const client = {
      auth: { getSession: async () => ({ data: { session: { user: { id: 'user' } } } }) },
      from: () => ({ select() { return this; }, eq() { return this; }, maybeSingle: async () => ({ data: { role } }) })
    };
    assert.equal(Boolean(await app.getSuperadminProfile(client)), role === 'superadmin');
  }
});

test('Penyesuaian stok dibatasi toko dan menolak konflik', async () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const app = context.window.NewboardApp;
  for (const conflict of [false, true]) {
    const filters = [];
    let update;
    const client = {
      from(table) {
        assert.equal(table, 'barang');
        return {
          select() { return this; },
          update(value) { update = value; return this; },
          eq(key, value) { filters.push([key, value]); return this; },
          maybeSingle() {
            return Promise.resolve({ data: update ? (conflict ? null : { id: 'b' }) : { id: 'b', stok_sekarang: 10 } });
          }
        };
      }
    };
    const guard = app.createWriteGuard();
    const operation = app.adjustStoreNumber(client, guard, 'barang', 'b', 't', 'stok_sekarang', -2);
    if (conflict) await assert.rejects(operation, /Data berubah/);
    else assert.equal(await operation, 8);
    assert.equal(update.stok_sekarang, 8);
    assert.equal(filters.filter(([key, value]) => key === 'toko_id' && value === 't').length, 2);
    assert.ok(filters.some(([key, value]) => key === 'stok_sekarang' && value === 10));
  }
});

test('Kegagalan tulis meminta pemeriksaan sebelum pengulangan', async () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const guard = context.window.NewboardApp.createWriteGuard();
  await assert.rejects(guard.write(Promise.resolve({ error: { message: 'ditolak' } })), /ditolak/);
  assert.match(guard.failureMessage(new Error('ditolak')), /Periksa data/);
  assert.equal(guard.needsReview, true);
});

test('Pembacaan bertahap mempertahankan filter toko dan mengambil halaman berikutnya', async () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/app.js'), context);
  const filters = [];
  const client = {
    from() {
      return {
        select() { return this; },
        eq(key, value) { filters.push([key, value]); return this; },
        order() { return this; },
        range(from, to) {
          assert.equal(to - from, 499);
          return Promise.resolve({ data: from === 0 ? Array.from({ length: 500 }, (_, id) => ({ id })) : [{ id: 500 }] });
        }
      };
    }
  };
  const rows = await context.window.NewboardApp.fetchStoreRows(client, 'barang', 't', [['kategori', 'A']]);
  assert.equal(rows.length, 501);
  assert.equal(filters.filter(([key, value]) => key === 'toko_id' && value === 't').length, 2);
  assert.equal(filters.filter(([key, value]) => key === 'kategori' && value === 'A').length, 2);
});
