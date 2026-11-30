/**
 * E-TOKO Dingin & Repair — Backend Google Apps Script (Code.gs)
 * Database: Google Sheets (Produk, Kategori, Customer, Transaksi, Invoice, PenggunaAdmin, Pengaturan, LogNotifikasi)
 * Terintegrasi dengan Next.js API Route Proxy di Vercel (/api/gas)
 */

const SHEET_SCHEMAS = {
  Produk: [
    'id', 'nama', 'kategori', 'harga', 'stok', 'garansi', 'deskripsi',
    'gambar', 'aktif', 'isJasa', 'created_at'
  ],
  Kategori: ['id', 'nama', 'ikon', 'created_at'],
  Customer: ['id', 'nama', 'hp', 'email', 'alamat', 'totalOrder', 'totalBelanja', 'created_at'],
  Transaksi: [
    'id', 'invoiceNo', 'tanggal', 'customerNama', 'customerHp', 'customerEmail',
    'customerAlamat', 'jadwalKunjungan', 'catatanTeknis', 'itemsJson', 'total',
    'metodeBayar', 'buktiTransfer', 'statusBayar', 'statusOrder', 'created_at'
  ],
  Invoice: ['id', 'invoiceNo', 'transaksiId', 'total', 'status', 'pdfUrl', 'created_at'],
  PenggunaAdmin: ['id', 'nama', 'email', 'password', 'role', 'permissionsJson', 'aktif', 'created_at'],
  Pengaturan: ['key', 'value', 'updated_at'],
  LogNotifikasi: ['id', 'waktu', 'kanal', 'tujuan', 'event', 'pesan', 'status']
};

/**
 * Jalankan fungsi ini SEKALI dari editor Apps Script untuk membuat seluruh sheet dan data awal.
 */
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const now = new Date().toISOString();

  Object.keys(SHEET_SCHEMAS).forEach((name) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(SHEET_SCHEMAS[name]);
      sheet.getRange(1, 1, 1, SHEET_SCHEMAS[name].length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
  });

  // Seed Kategori jika kosong
  const catSheet = ss.getSheetByName('Kategori');
  if (catSheet.getLastRow() <= 1) {
    const defaultCats = [
      ['CAT-1', 'AC', 'snowflake', now],
      ['CAT-2', 'Mesin Cuci', 'waves', now],
      ['CAT-3', 'Kulkas', 'refrigerator', now],
      ['CAT-4', 'Jasa Repair', 'wrench', now]
    ];
    catSheet.getRange(2, 1, defaultCats.length, defaultCats[0].length).setValues(defaultCats);
  }

  // Seed Produk awal jika kosong
  const prodSheet = ss.getSheetByName('Produk');
  if (prodSheet.getLastRow() <= 1) {
    const seedProducts = [
      ['PRD-101', 'AC Split Daikin 1 PK Inverter FTKQ25', 'AC', 5450000, 12, 'Garansi Kompresor 3 Thn', 'Hemat listrik, pendinginan cepat, cocok untuk kamar 12-18 m2. Sudah termasuk remote & bracket indoor.', 'https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-102', 'AC Split Gree 0.5 PK Standard MOO5S', 'AC', 3250000, 18, 'Garansi 5 Thn Sparepart', 'Freon R32 ramah lingkungan, suara halus 19 dB, proteksi anti karat gold fin.', 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-103', 'AC Split Sharp 1.5 PK Plasmacluster', 'AC', 6150000, 7, 'Garansi Kompresor 10 Thn', 'Dilengkapi ion Plasmacluster pembasmi bakteri & bau, cocok untuk ruang keluarga.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-201', 'Mesin Cuci LG Front Loading 8 Kg Inverter', 'Mesin Cuci', 5890000, 9, 'Garansi Motor 10 Thn', 'Teknologi AI DD & Steam cuci higienis, putaran 1200 RPM, hemat air dan listrik.', 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-202', 'Mesin Cuci Samsung Top Loading 9 Kg Wobble', 'Mesin Cuci', 3650000, 14, 'Garansi Motor 11 Thn', 'Anti kusut dengan pulsator Wobble, tabung Diamond Drum awet untuk pakaian harian.', 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-203', 'Mesin Cuci Polytron 2 Tabung 8 Kg Primadona', 'Mesin Cuci', 1750000, 20, 'Garansi Resmi 3 Thn', 'Daya listrik rendah 220 Watt, bodi anti karat, kuat untuk cucian keluarga besar.', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-301', 'Kulkas 2 Pintu Sharp 256L Shine J-Tech Inverter', 'Kulkas', 3850000, 11, 'Garansi Kompresor 10 Thn', 'Pendinginan merata Fan Cooling, rak kaca tempered tahan beban 100 kg, hemat daya.', 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-302', 'Kulkas Side by Side LG 509L Smart Inverter', 'Kulkas', 9450000, 5, 'Garansi Kompresor 10 Thn', 'Kapasitas ekstra luas, Multi Air Flow, layar kontrol suhu sentuh modern.', 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['PRD-303', 'Kulkas 1 Pintu Aqua 165L Low Voltage', 'Kulkas', 1950000, 15, 'Garansi Kompresor 7 Thn', 'Tetap dingin stabil meski tegangan rumah turun hingga 160V, freezer jumbo.', 'https://images.unsplash.com/photo-1536353284924-9220c464e262?auto=format&fit=crop&w=600&q=80', true, false, now],
      ['SRV-401', 'Jasa Cuci AC Split (0.5 - 2 PK) + Cek Freon', 'Jasa Repair', 85000, 999, 'Garansi Kerja 14 Hari', 'Pembersihan unit indoor & outdoor menyeluruh, semprot saluran drainase, cek tekanan freon & ampere.', 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80', true, true, now],
      ['SRV-402', 'Jasa Isi / Tambah Freon AC (R32 / R410A)', 'Jasa Repair', 225000, 999, 'Garansi Kebocoran 30 Hari', 'Pengecekan kebocoran pipa flare, vakum ringan, dan pengisian freon sesuai standar tekanan pabrikan.', 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80', true, true, now],
      ['SRV-403', 'Jasa Bongkar Pasang AC Split (Pindah Unit)', 'Jasa Repair', 375000, 999, 'Garansi Instalasi 30 Hari', 'Bongkar unit lama aman tanpa buang freon (pump down) dan pasang kembali di lokasi baru.', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80', true, true, now],
      ['SRV-404', 'Jasa Servis Mesin Cuci (Error / Bocor / Tidak Spin)', 'Jasa Repair', 150000, 999, 'Garansi Servis 30 Hari', 'Diagnosa & perbaikan modul PCB, drain motor, bearing, inlet valve, atau belt mesin cuci 1 & 2 tabung.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80', true, true, now],
      ['SRV-405', 'Jasa Servis Kulkas (Tidak Dingin / Isi Freon R600a)', 'Jasa Repair', 175000, 999, 'Garansi Servis 30 Hari', 'Perbaikan overload/PTC relay, thermostat, defrost heater, flushing pipa kapiler, dan isi freon kulkas.', 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=600&q=80', true, true, now]
    ];
    prodSheet.getRange(2, 1, seedProducts.length, seedProducts[0].length).setValues(seedProducts);
  }

  // Seed PenggunaAdmin jika kosong
  const adminSheet = ss.getSheetByName('PenggunaAdmin');
  if (adminSheet.getLastRow() <= 1) {
    const defaultAdmins = [
      ['ADM-1', 'Owner E-TOKO', 'owner@etoko.id', 'owner123', 'Owner', JSON.stringify({ dashboard: true, produk: true, transaksi: true, crm: true, laporan: true, rbac: true, integrasi: true }), true, now],
      ['ADM-2', 'Admin Kasir', 'admin@etoko.id', 'admin123', 'Admin', JSON.stringify({ dashboard: true, produk: true, transaksi: true, crm: true, laporan: false, rbac: false, integrasi: false }), true, now]
    ];
    adminSheet.getRange(2, 1, defaultAdmins.length, defaultAdmins[0].length).setValues(defaultAdmins);
  }

  // Seed Pengaturan jika kosong
  const setSheet = ss.getSheetByName('Pengaturan');
  if (setSheet.getLastRow() <= 1) {
    const defaultSettings = [
      ['paymentGatewayActive', 'false', now],
      ['paymentGatewayProvider', 'Midtrans / Xendit', now],
      ['waGatewayActive', 'false', now],
      ['waGatewayEndpoint', '', now],
      ['bankInfo', 'BCA 1234567890 a.n. E-TOKO Dingin & Repair', now],
      ['storePhone', '0812-3456-7890', now]
    ];
    setSheet.getRange(2, 1, defaultSettings.length, defaultSettings[0].length).setValues(defaultSettings);
  }

  return 'Setup seluruh sheet E-TOKO Dingin & Repair berhasil!';
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheetToObjects(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() <= 1) return [];
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  return data.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i];
    });
    return obj;
  });
}

function getSettingsMap() {
  const rows = sheetToObjects('Pengaturan');
  const map = {};
  rows.forEach((r) => {
    map[r.key] = r.value === 'true' ? true : r.value === 'false' ? false : r.value;
  });
  return map;
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'bootstrap';

    if (action === 'ping') {
      return jsonOutput({
        status: 'ok',
        message: 'Koneksi ke Google Apps Script E-TOKO Dingin & Repair berhasil!',
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'bootstrap') {
      const products = sheetToObjects('Produk').map((p) => ({
        ...p,
        harga: Number(p.harga) || 0,
        stok: Number(p.stok) || 0,
        aktif: p.aktif === true || p.aktif === 'true' || p.aktif === 'TRUE',
        isJasa: p.isJasa === true || p.isJasa === 'true' || p.isJasa === 'TRUE'
      }));
      const transactions = sheetToObjects('Transaksi').map((t) => ({
        ...t,
        total: Number(t.total) || 0,
        items: (() => { try { return JSON.parse(t.itemsJson || '[]'); } catch (_) { return []; } })()
      })).reverse();
      const customers = sheetToObjects('Customer').map((c) => ({
        ...c,
        totalOrder: Number(c.totalOrder) || 0,
        totalBelanja: Number(c.totalBelanja) || 0
      }));
      const admins = sheetToObjects('PenggunaAdmin').map((a) => ({
        id: a.id,
        nama: a.nama,
        email: a.email,
        password: a.password,
        role: a.role,
        aktif: a.aktif === true || a.aktif === 'true',
        permissions: (() => { try { return JSON.parse(a.permissionsJson || '{}'); } catch (_) { return {}; } })()
      }));
      const settings = getSettingsMap();
      const logs = sheetToObjects('LogNotifikasi').reverse().slice(0, 50);

      return jsonOutput({
        status: 'ok',
        data: { products, transactions, customers, admins, settings, logs }
      });
    }

    return jsonOutput({ status: 'error', message: 'Action GET tidak dikenali: ' + action });
  } catch (err) {
    return jsonOutput({ status: 'error', message: err.toString() });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const payload = JSON.parse(e.postData.contents || '{}');
    const action = payload.action;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date().toISOString();

    if (action === 'createOrder') {
      const order = payload.order;
      const trxSheet = ss.getSheetByName('Transaksi');
      const id = order.id || ('TRX-' + Date.now());
      const invoiceNo = order.invoiceNo || ('INV-' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd') + '-' + Math.floor(100 + Math.random() * 900));

      trxSheet.appendRow([
        id,
        invoiceNo,
        order.tanggal || now,
        order.customerNama || '',
        order.customerHp || '',
        order.customerEmail || '',
        order.customerAlamat || '',
        order.jadwalKunjungan || '-',
        order.catatanTeknis || '-',
        JSON.stringify(order.items || []),
        Number(order.total) || 0,
        order.metodeBayar || 'Transfer Manual',
        order.buktiTransfer || '-',
        order.statusBayar || 'Menunggu Verifikasi',
        order.statusOrder || 'Baru',
        now
      ]);

      // Catat Invoice
      const invSheet = ss.getSheetByName('Invoice');
      invSheet.appendRow(['INVREC-' + Date.now(), invoiceNo, id, Number(order.total) || 0, order.statusBayar || 'Menunggu Verifikasi', '', now]);

      // Update / Tambah Customer CRM
      upsertCustomer_(ss, order, now);

      // Kurangi stok produk fisik
      decrementStock_(ss, order.items || []);

      // Log & Notifikasi Email
      logAndNotify_(ss, order.customerEmail, order.customerHp, 'Order Baru', 'Pesanan ' + invoiceNo + ' sebesar Rp ' + (Number(order.total) || 0).toLocaleString('id-ID') + ' telah diterima.');

      return jsonOutput({ status: 'ok', id: id, invoiceNo: invoiceNo });
    }

    if (action === 'updateOrderStatus') {
      const trxSheet = ss.getSheetByName('Transaksi');
      const values = trxSheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(payload.id)) {
          if (payload.statusOrder) trxSheet.getRange(i + 1, 15).setValue(payload.statusOrder);
          if (payload.statusBayar) trxSheet.getRange(i + 1, 14).setValue(payload.statusBayar);
          logAndNotify_(
            ss,
            values[i][5],
            values[i][4],
            'Update Status',
            'Status pesanan ' + values[i][1] + ' diperbarui menjadi: ' + (payload.statusOrder || values[i][14]) + ' (' + (payload.statusBayar || values[i][13]) + ').'
          );
          return jsonOutput({ status: 'ok', message: 'Status pesanan diperbarui.' });
        }
      }
      return jsonOutput({ status: 'error', message: 'Transaksi tidak ditemukan.' });
    }

    if (action === 'saveProduct') {
      const p = payload.product;
      const sheet = ss.getSheetByName('Produk');
      const values = sheet.getDataRange().getValues();
      let foundRow = -1;
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(p.id)) {
          foundRow = i + 1;
          break;
        }
      }
      const rowData = [
        p.id || ('PRD-' + Date.now()),
        p.nama,
        p.kategori,
        Number(p.harga) || 0,
        Number(p.stok) || 0,
        p.garansi || 'Garansi Toko',
        p.deskripsi || '',
        p.gambar || '',
        p.aktif !== false,
        p.kategori === 'Jasa Repair' || p.isJasa === true,
        now
      ];
      if (foundRow > 0) {
        sheet.getRange(foundRow, 1, 1, rowData.length).setValues([rowData]);
      } else {
        sheet.appendRow(rowData);
      }
      return jsonOutput({ status: 'ok', id: rowData[0] });
    }

    if (action === 'deleteProduct') {
      const sheet = ss.getSheetByName('Produk');
      const values = sheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(payload.id)) {
          sheet.deleteRow(i + 1);
          return jsonOutput({ status: 'ok' });
        }
      }
      return jsonOutput({ status: 'error', message: 'Produk tidak ditemukan.' });
    }

    if (action === 'saveAdminPermissions') {
      const sheet = ss.getSheetByName('PenggunaAdmin');
      const values = sheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(payload.id)) {
          sheet.getRange(i + 1, 6).setValue(JSON.stringify(payload.permissions || {}));
          return jsonOutput({ status: 'ok' });
        }
      }
      return jsonOutput({ status: 'error', message: 'Admin tidak ditemukan.' });
    }

    if (action === 'saveSettings') {
      const sheet = ss.getSheetByName('Pengaturan');
      const values = sheet.getDataRange().getValues();
      const incoming = payload.settings || {};
      Object.keys(incoming).forEach((k) => {
        let updated = false;
        for (let i = 1; i < values.length; i++) {
          if (String(values[i][0]) === k) {
            sheet.getRange(i + 1, 2).setValue(String(incoming[k]));
            sheet.getRange(i + 1, 3).setValue(now);
            updated = true;
            break;
          }
        }
        if (!updated) {
          sheet.appendRow([k, String(incoming[k]), now]);
        }
      });
      return jsonOutput({ status: 'ok' });
    }

    return jsonOutput({ status: 'error', message: 'Action POST tidak dikenali: ' + action });
  } catch (err) {
    return jsonOutput({ status: 'error', message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

function upsertCustomer_(ss, order, now) {
  const sheet = ss.getSheetByName('Customer');
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][2]) === String(order.customerHp)) {
      const newOrders = (Number(values[i][5]) || 0) + 1;
      const newSpent = (Number(values[i][6]) || 0) + (Number(order.total) || 0);
      sheet.getRange(i + 1, 2).setValue(order.customerNama || values[i][1]);
      sheet.getRange(i + 1, 4).setValue(order.customerEmail || values[i][3]);
      sheet.getRange(i + 1, 5).setValue(order.customerAlamat || values[i][4]);
      sheet.getRange(i + 1, 6).setValue(newOrders);
      sheet.getRange(i + 1, 7).setValue(newSpent);
      return;
    }
  }
  sheet.appendRow([
    'CUST-' + Date.now(),
    order.customerNama || '',
    order.customerHp || '',
    order.customerEmail || '',
    order.customerAlamat || '',
    1,
    Number(order.total) || 0,
    now
  ]);
}

function decrementStock_(ss, items) {
  const sheet = ss.getSheetByName('Produk');
  const values = sheet.getDataRange().getValues();
  items.forEach((item) => {
    if (item.isJasa) return;
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][0]) === String(item.id)) {
        const currentStock = Number(values[i][4]) || 0;
        const nextStock = Math.max(0, currentStock - (Number(item.qty) || 1));
        sheet.getRange(i + 1, 5).setValue(nextStock);
        break;
      }
    }
  });
}

function logAndNotify_(ss, email, hp, eventName, message) {
  const logSheet = ss.getSheetByName('LogNotifikasi');
  const now = new Date().toISOString();

  // Kirim email otomatis jika email tersedia
  if (email && email.indexOf('@') > 0) {
    try {
      MailApp.sendEmail({
        to: email,
        subject: '[E-TOKO Dingin & Repair] ' + eventName,
        body: message + '\n\nTerima kasih telah bertransaksi di E-TOKO Dingin & Repair.'
      });
      logSheet.appendRow(['LOG-' + Date.now(), now, 'Email', email, eventName, message, 'Terkirim']);
    } catch (e) {
      logSheet.appendRow(['LOG-' + Date.now(), now, 'Email', email, eventName, message, 'Gagal: ' + e.message]);
    }
  }

  // Catat log WA (atau kirim ke WA Gateway jika aktif)
  const settings = getSettingsMap();
  if (hp) {
    if (settings.waGatewayActive && settings.waGatewayEndpoint) {
      try {
        UrlFetchApp.fetch(settings.waGatewayEndpoint, {
          method: 'post',
          contentType: 'application/json',
          payload: JSON.stringify({ target: hp, message: message }),
          muteHttpExceptions: true
        });
        logSheet.appendRow(['LOG-' + (Date.now() + 1), now, 'WhatsApp', hp, eventName, message, 'Terkirim via Gateway']);
      } catch (e) {
        logSheet.appendRow(['LOG-' + (Date.now() + 1), now, 'WhatsApp', hp, eventName, message, 'Gagal WA: ' + e.message]);
      }
    } else {
      logSheet.appendRow(['LOG-' + (Date.now() + 1), now, 'WhatsApp', hp, eventName, message, 'Simulasi (Gateway Nonaktif)']);
    }
  }
}
