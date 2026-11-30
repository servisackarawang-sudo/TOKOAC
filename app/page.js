'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Snowflake, Waves, Wrench, ShoppingCart, Search, Plus, Minus, Trash2,
  CheckCircle2, Clock, Truck, FileText, Printer, ShieldCheck, LogIn, LogOut,
  LayoutDashboard, Package, Receipt, Users, BarChart3, Settings, Lock,
  RefreshCw, Wifi, WifiOff, Download, Phone, Mail, MapPin, Calendar,
  AlertCircle, X, Edit3, Eye, Bell
} from 'lucide-react';

const SEED_PRODUCTS = [
  { id: 'PRD-101', nama: 'AC Split Daikin 1 PK Inverter FTKQ25', kategori: 'AC', harga: 5450000, stok: 12, garansi: 'Garansi Kompresor 3 Thn', deskripsi: 'Hemat listrik, pendinginan cepat, cocok untuk kamar 12-18 m2. Sudah termasuk remote & bracket indoor.', gambar: 'https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-102', nama: 'AC Split Gree 0.5 PK Standard MOO5S', kategori: 'AC', harga: 3250000, stok: 18, garansi: 'Garansi 5 Thn Sparepart', deskripsi: 'Freon R32 ramah lingkungan, suara halus 19 dB, proteksi anti karat gold fin.', gambar: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-103', nama: 'AC Split Sharp 1.5 PK Plasmacluster', kategori: 'AC', harga: 6150000, stok: 7, garansi: 'Garansi Kompresor 10 Thn', deskripsi: 'Dilengkapi ion Plasmacluster pembasmi bakteri & bau, cocok untuk ruang keluarga.', gambar: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-201', nama: 'Mesin Cuci LG Front Loading 8 Kg Inverter', kategori: 'Mesin Cuci', harga: 5890000, stok: 9, garansi: 'Garansi Motor 10 Thn', deskripsi: 'Teknologi AI DD & Steam cuci higienis, putaran 1200 RPM, hemat air dan listrik.', gambar: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-202', nama: 'Mesin Cuci Samsung Top Loading 9 Kg Wobble', kategori: 'Mesin Cuci', harga: 3650000, stok: 14, garansi: 'Garansi Motor 11 Thn', deskripsi: 'Anti kusut dengan pulsator Wobble, tabung Diamond Drum awet untuk pakaian harian.', gambar: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-203', nama: 'Mesin Cuci Polytron 2 Tabung 8 Kg Primadona', kategori: 'Mesin Cuci', harga: 1750000, stok: 20, garansi: 'Garansi Resmi 3 Thn', deskripsi: 'Daya listrik rendah 220 Watt, bodi anti karat, kuat untuk cucian keluarga besar.', gambar: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-301', nama: 'Kulkas 2 Pintu Sharp 256L Shine J-Tech Inverter', kategori: 'Kulkas', harga: 3850000, stok: 11, garansi: 'Garansi Kompresor 10 Thn', deskripsi: 'Pendinginan merata Fan Cooling, rak kaca tempered tahan beban 100 kg, hemat daya.', gambar: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-302', nama: 'Kulkas Side by Side LG 509L Smart Inverter', kategori: 'Kulkas', harga: 9450000, stok: 5, garansi: 'Garansi Kompresor 10 Thn', deskripsi: 'Kapasitas ekstra luas, Multi Air Flow, layar kontrol suhu sentuh modern.', gambar: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'PRD-303', nama: 'Kulkas 1 Pintu Aqua 165L Low Voltage', kategori: 'Kulkas', harga: 1950000, stok: 15, garansi: 'Garansi Kompresor 7 Thn', deskripsi: 'Tetap dingin stabil meski tegangan rumah turun hingga 160V, freezer jumbo.', gambar: 'https://images.unsplash.com/photo-1536353284924-9220c464e262?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: false },
  { id: 'SRV-401', nama: 'Jasa Cuci AC Split (0.5 - 2 PK) + Cek Freon', kategori: 'Jasa Repair', harga: 85000, stok: 999, garansi: 'Garansi Kerja 14 Hari', deskripsi: 'Pembersihan unit indoor & outdoor menyeluruh, semprot saluran drainase, cek tekanan freon & ampere.', gambar: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: true },
  { id: 'SRV-402', nama: 'Jasa Isi / Tambah Freon AC (R32 / R410A)', kategori: 'Jasa Repair', harga: 225000, stok: 999, garansi: 'Garansi Kebocoran 30 Hari', deskripsi: 'Pengecekan kebocoran pipa flare, vakum ringan, dan pengisian freon sesuai standar tekanan pabrikan.', gambar: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: true },
  { id: 'SRV-403', nama: 'Jasa Bongkar Pasang AC Split (Pindah Unit)', kategori: 'Jasa Repair', harga: 375000, stok: 999, garansi: 'Garansi Instalasi 30 Hari', deskripsi: 'Bongkar unit lama aman tanpa buang freon (pump down) dan pasang kembali di lokasi baru.', gambar: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: true },
  { id: 'SRV-404', nama: 'Jasa Servis Mesin Cuci (Error / Bocor / Tidak Spin)', kategori: 'Jasa Repair', harga: 150000, stok: 999, garansi: 'Garansi Servis 30 Hari', deskripsi: 'Diagnosa & perbaikan modul PCB, drain motor, bearing, inlet valve, atau belt mesin cuci 1 & 2 tabung.', gambar: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: true },
  { id: 'SRV-405', nama: 'Jasa Servis Kulkas (Tidak Dingin / Isi Freon R600a)', kategori: 'Jasa Repair', harga: 175000, stok: 999, garansi: 'Garansi Servis 30 Hari', deskripsi: 'Perbaikan overload/PTC relay, thermostat, defrost heater, flushing pipa kapiler, dan isi freon kulkas.', gambar: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=600&q=80', aktif: true, isJasa: true }
];

const SEED_ADMINS = [
  { id: 'ADM-1', nama: 'Owner E-TOKO', email: 'owner@etoko.id', password: 'owner123', role: 'Owner', aktif: true, permissions: { dashboard: true, produk: true, transaksi: true, crm: true, laporan: true, rbac: true, integrasi: true } },
  { id: 'ADM-2', nama: 'Admin Kasir', email: 'admin@etoko.id', password: 'admin123', role: 'Admin', aktif: true, permissions: { dashboard: true, produk: true, transaksi: true, crm: true, laporan: false, rbac: false, integrasi: false } }
];

const SEED_SETTINGS = {
  paymentGatewayActive: false,
  paymentGatewayProvider: 'Midtrans / Xendit',
  waGatewayActive: false,
  waGatewayEndpoint: '',
  bankInfo: 'BCA 1234567890 a.n. E-TOKO Dingin & Repair',
  storePhone: '0812-3456-7890'
};

const SEED_TRANSACTIONS = [
  {
    id: 'TRX-17328001',
    invoiceNo: 'INV-20261129-101',
    tanggal: '2026-11-29T09:30:00.000Z',
    customerNama: 'Budi Santoso',
    customerHp: '081234567891',
    customerEmail: 'budi@contoh.id',
    customerAlamat: 'Jl. Melati Raya No. 14, Blok B2',
    jadwalKunjungan: '2026-11-30 (Pagi 09:00-12:00)',
    catatanTeknis: 'AC Daikin 1 PK - Kurang dingin & netes air',
    items: [{ id: 'SRV-401', nama: 'Jasa Cuci AC Split (0.5 - 2 PK) + Cek Freon', kategori: 'Jasa Repair', harga: 85000, qty: 2, isJasa: true }],
    total: 170000,
    metodeBayar: 'Transfer Manual',
    buktiTransfer: 'bukti_budi_bca.jpg',
    statusBayar: 'Lunas',
    statusOrder: 'Teknisi OTW'
  },
  {
    id: 'TRX-17328002',
    invoiceNo: 'INV-20261129-102',
    tanggal: '2026-11-29T11:15:00.000Z',
    customerNama: 'Siti Aminah',
    customerHp: '085612349876',
    customerEmail: 'siti@contoh.id',
    customerAlamat: 'Perum Griya Indah Blok C5 No. 8',
    jadwalKunjungan: '2026-11-30 (Siang 13:00-16:00)',
    catatanTeknis: 'Pengiriman unit baru + pasang dasar',
    items: [{ id: 'PRD-301', nama: 'Kulkas 2 Pintu Sharp 256L Shine J-Tech Inverter', kategori: 'Kulkas', harga: 3850000, qty: 1, isJasa: false }],
    total: 3850000,
    metodeBayar: 'QRIS / VA Otomatis',
    buktiTransfer: 'PG-AUTO-9921',
    statusBayar: 'Lunas',
    statusOrder: 'Selesai'
  }
];

const formatRp = (num) =>
  'Rp ' + (Number(num) || 0).toLocaleString('id-ID');

const STATUS_STEPS = ['Baru', 'Diproses', 'Teknisi OTW', 'Selesai'];

export default function EtokoApp() {
  const [view, setView] = useState('store'); // store | history | admin
  const [adminTab, setAdminTab] = useState('dashboard');
  const [syncMode, setSyncMode] = useState('checking'); // checking | live | demo | error
  const [syncMsg, setSyncMsg] = useState('Memeriksa koneksi Google Sheets...');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Core Data States
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [transactions, setTransactions] = useState(SEED_TRANSACTIONS);
  const [admins, setAdmins] = useState(SEED_ADMINS);
  const [settings, setSettings] = useState(SEED_SETTINGS);
  const [logs, setLogs] = useState([]);

  // Storefront States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [repairUnit, setRepairUnit] = useState('');
  const [repairIssue, setRepairIssue] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState(null);

  // Checkout Form
  const [checkoutForm, setCheckoutForm] = useState({
    nama: '',
    hp: '',
    email: '',
    alamat: '',
    jadwalTanggal: '',
    jadwalSesi: 'Pagi (09:00 - 12:00)',
    metodeBayar: 'Transfer Manual',
    buktiTransfer: ''
  });

  // Order History Lookup
  const [historyQuery, setHistoryQuery] = useState('');

  // Auth States
  const [currentUser, setCurrentUser] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Product Form Modal
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [prodForm, setProdForm] = useState({
    nama: '', kategori: 'AC', harga: '', stok: '10', garansi: 'Garansi Resmi 1 Thn', deskripsi: '', gambar: '', aktif: true
  });

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Load initial data from /api/gas or fallback to localStorage
  const fetchBootstrap = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gas?action=bootstrap', { cache: 'no-store' });
      const json = await res.json();
      if (json.status === 'ok' && json.data) {
        setSyncMode('live');
        setSyncMsg('Terhubung Live ke Google Sheets (GAS)');
        if (json.data.products?.length) setProducts(json.data.products);
        if (json.data.transactions) setTransactions(json.data.transactions);
        if (json.data.admins?.length) setAdmins(json.data.admins);
        if (json.data.settings) setSettings((prev) => ({ ...prev, ...json.data.settings }));
        if (json.data.logs) setLogs(json.data.logs);
      } else if (json.status === 'demo') {
        setSyncMode('demo');
        setSyncMsg('Mode Demo Lokal (Atur GAS_API_URL di Vercel untuk sinkron Google Sheets)');
        loadLocalFallback();
      } else {
        setSyncMode('error');
        setSyncMsg(json.message || 'Gagal membaca data GAS.');
        loadLocalFallback();
      }
    } catch (err) {
      setSyncMode('demo');
      setSyncMsg('Mode Demo Lokal (Offline / GAS belum dikonfigurasi)');
      loadLocalFallback();
    } finally {
      setLoading(false);
    }
  };

  const loadLocalFallback = () => {
    try {
      const saved = localStorage.getItem('etoko_dingin_state_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.transactions) setTransactions(parsed.transactions);
        if (parsed.admins) setAdmins(parsed.admins);
        if (parsed.settings) setSettings(parsed.settings);
        if (parsed.logs) setLogs(parsed.logs);
      }
    } catch (_) {}
  };

  const saveLocalFallback = (nextState) => {
    try {
      localStorage.setItem('etoko_dingin_state_v1', JSON.stringify(nextState));
    } catch (_) {}
  };

  useEffect(() => {
    fetchBootstrap();
  }, []);

  useEffect(() => {
    if (syncMode === 'demo') {
      saveLocalFallback({ products, transactions, admins, settings, logs });
    }
  }, [products, transactions, admins, settings, logs, syncMode]);

  const postToGas = async (payload) => {
    if (syncMode !== 'live') return { status: 'demo' };
    try {
      const res = await fetch('/api/gas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (err) {
      return { status: 'error', message: err.message };
    }
  };

  // Filtered storefront products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.aktif) return false;
      const matchCat = selectedCategory === 'Semua' || p.kategori === selectedCategory;
      const matchSearch =
        p.nama.toLowerCase().includes(search.toLowerCase()) ||
        p.deskripsi.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, search]);

  // Cart helpers
  const addToCart = (product, customNote = '') => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && (i.catatan || '') === customNote);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && (i.catatan || '') === customNote
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { ...product, qty: 1, catatan: customNote }];
    });
    showToast(`${product.nama} ditambahkan ke keranjang`);
    setDetailProduct(null);
    setRepairUnit('');
    setRepairIssue('');
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.harga * item.qty, 0),
    [cart]
  );

  // Checkout submit
  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return;
    setLoading(true);

    const now = new Date();
    const ymd = now.toISOString().slice(0, 10).replace(/-/g, '');
    const invoiceNo = `INV-${ymd}-${Math.floor(100 + Math.random() * 900)}`;
    const isPg = settings.paymentGatewayActive && checkoutForm.metodeBayar === 'QRIS / VA Otomatis';

    const technicalNotes = cart
      .filter((i) => i.catatan)
      .map((i) => `${i.nama}: ${i.catatan}`)
      .join(' | ');

    const newOrder = {
      id: 'TRX-' + Date.now(),
      invoiceNo,
      tanggal: now.toISOString(),
      customerNama: checkoutForm.nama,
      customerHp: checkoutForm.hp,
      customerEmail: checkoutForm.email,
      customerAlamat: checkoutForm.alamat,
      jadwalKunjungan: checkoutForm.jadwalTanggal
        ? `${checkoutForm.jadwalTanggal} (${checkoutForm.jadwalSesi})`
        : 'Konfirmasi via WhatsApp',
      catatanTeknis: technicalNotes || '-',
      items: cart.map((i) => ({
        id: i.id,
        nama: i.nama,
        kategori: i.kategori,
        harga: i.harga,
        qty: i.qty,
        isJasa: i.isJasa,
        catatan: i.catatan || ''
      })),
      total: cartTotal,
      metodeBayar: checkoutForm.metodeBayar,
      buktiTransfer: isPg ? 'PG-AUTO-' + Math.floor(1000 + Math.random() * 9000) : (checkoutForm.buktiTransfer || 'Menunggu upload'),
      statusBayar: isPg ? 'Lunas' : 'Menunggu Verifikasi',
      statusOrder: 'Baru'
    };

    await postToGas({ action: 'createOrder', order: newOrder });

    setTransactions((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        if (p.isJasa) return p;
        const ordered = cart.filter((c) => c.id === p.id).reduce((s, c) => s + c.qty, 0);
        return ordered > 0 ? { ...p, stok: Math.max(0, p.stok - ordered) } : p;
      })
    );
    setLogs((prev) => [
      {
        id: 'LOG-' + Date.now(),
        waktu: now.toISOString(),
        kanal: settings.waGatewayActive ? 'WhatsApp & Email' : 'Email / Simulasi WA',
        tujuan: `${newOrder.customerHp} / ${newOrder.customerEmail || '-'}`,
        event: 'Order Baru',
        pesan: `Pesanan ${invoiceNo} (${formatRp(newOrder.total)}) diterima.`,
        status: 'Terkirim'
      },
      ...prev
    ]);

    setCart([]);
    setCheckoutOpen(false);
    setActiveInvoice(newOrder);
    setLoading(false);
    showToast(`Pesanan ${invoiceNo} berhasil dibuat!`);
  };

  // Derived CRM Customer list
  const customers = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const key = t.customerHp || t.customerEmail || t.customerNama;
      if (!map[key]) {
        map[key] = {
          nama: t.customerNama,
          hp: t.customerHp,
          email: t.customerEmail,
          alamat: t.customerAlamat,
          totalOrder: 0,
          totalBelanja: 0
        };
      }
      map[key].totalOrder += 1;
      map[key].totalBelanja += Number(t.total) || 0;
    });
    return Object.values(map).sort((a, b) => b.totalBelanja - a.totalBelanja);
  }, [transactions]);

  // History lookup
  const matchedHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    if (!q) return [];
    return transactions.filter(
      (t) =>
        (t.customerHp || '').toLowerCase().includes(q) ||
        (t.customerEmail || '').toLowerCase().includes(q) ||
        (t.invoiceNo || '').toLowerCase().includes(q)
    );
  }, [transactions, historyQuery]);

  // Admin Login
  const handleLogin = (e) => {
    e.preventDefault();
    const found = admins.find(
      (a) => a.email.toLowerCase() === loginEmail.trim().toLowerCase() && a.password === loginPass && a.aktif
    );
    if (!found) {
      showToast('Email atau password salah!', 'error');
      return;
    }
    setCurrentUser(found);
    setLoginModalOpen(false);
    setView('admin');
    setAdminTab('dashboard');
    showToast(`Selamat datang, ${found.nama} (${found.role})`);
  };

  // Admin: Update order status
  const handleUpdateOrderStatus = async (id, statusOrder, statusBayar) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, statusOrder: statusOrder || t.statusOrder, statusBayar: statusBayar || t.statusBayar } : t
      )
    );
    await postToGas({ action: 'updateOrderStatus', id, statusOrder, statusBayar });
    showToast('Status pesanan diperbarui & notifikasi dicatat');
  };

  // Admin: Save product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const prod = {
      id: editingProduct ? editingProduct.id : 'PRD-' + Date.now(),
      nama: prodForm.nama,
      kategori: prodForm.kategori,
      harga: Number(prodForm.harga) || 0,
      stok: prodForm.kategori === 'Jasa Repair' ? 999 : Number(prodForm.stok) || 0,
      garansi: prodForm.garansi || 'Garansi Toko',
      deskripsi: prodForm.deskripsi,
      gambar: prodForm.gambar || 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80',
      aktif: prodForm.aktif,
      isJasa: prodForm.kategori === 'Jasa Repair'
    };

    if (editingProduct) {
      setProducts((prev) => prev.map((p) => (p.id === prod.id ? prod : p)));
    } else {
      setProducts((prev) => [prod, ...prev]);
    }
    await postToGas({ action: 'saveProduct', product: prod });
    setProductModalOpen(false);
    setEditingProduct(null);
    showToast('Data produk/jasa berhasil disimpan');
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Hapus produk/jasa ini?')) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    await postToGas({ action: 'deleteProduct', id });
    showToast('Produk dihapus');
  };

  // Admin: RBAC Toggle
  const toggleAdminPerm = async (adminId, key) => {
    let updatedPerms = null;
    setAdmins((prev) =>
      prev.map((a) => {
        if (a.id !== adminId) return a;
        updatedPerms = { ...a.permissions, [key]: !a.permissions[key] };
        return { ...a, permissions: updatedPerms };
      })
    );
    if (updatedPerms) {
      await postToGas({ action: 'saveAdminPermissions', id: adminId, permissions: updatedPerms });
      showToast('Hak akses Admin diperbarui');
    }
  };

  // Admin: Save Settings
  const handleSaveSettings = async (nextSettings) => {
    setSettings(nextSettings);
    await postToGas({ action: 'saveSettings', settings: nextSettings });
    showToast('Pengaturan integrasi disimpan');
  };

  // Export CSV
  const exportCsv = () => {
    const headers = ['Invoice', 'Tanggal', 'Customer', 'HP', 'Total', 'Metode Bayar', 'Status Bayar', 'Status Order'];
    const rows = transactions.map((t) => [
      t.invoiceNo,
      t.tanggal.slice(0, 10),
      `"${t.customerNama}"`,
      t.customerHp,
      t.total,
      `"${t.metodeBayar}"`,
      t.statusBayar,
      t.statusOrder
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_ETOKO_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Sales by Category for Chart
  const salesByCategory = useMemo(() => {
    const map = { AC: 0, 'Mesin Cuci': 0, Kulkas: 0, 'Jasa Repair': 0 };
    transactions.forEach((t) => {
      (t.items || []).forEach((item) => {
        const cat = map[item.kategori] !== undefined ? item.kategori : 'Jasa Repair';
        map[cat] += (Number(item.harga) || 0) * (Number(item.qty) || 1);
      });
    });
    const maxVal = Math.max(...Object.values(map), 1);
    return Object.entries(map).map(([kategori, total]) => ({
      kategori,
      total,
      pct: Math.round((total / maxVal) * 100)
    }));
  }, [transactions]);

  const totalRevenue = useMemo(
    () => transactions.reduce((s, t) => s + (Number(t.total) || 0), 0),
    [transactions]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Toast */}
      {toast && (
        <div className={`no-print fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 text-white ${toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'}`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          {toast.text}
        </div>
      )}

      {/* Sync Banner */}
      <div className={`no-print text-xs px-4 py-1.5 flex items-center justify-between ${syncMode === 'live' ? 'bg-emerald-700 text-white' : syncMode === 'error' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-200'}`}>
        <div className="flex items-center gap-2">
          {syncMode === 'live' ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          <span>{syncMsg}</span>
        </div>
        <button onClick={fetchBootstrap} disabled={loading} className="flex items-center gap-1 hover:underline font-medium">
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          Sinkronkan
        </button>
      </div>

      {/* Navbar */}
      <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div onClick={() => setView('store')} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
              <Snowflake className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight text-base sm:text-lg">E-TOKO Dingin & Repair</h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">AC • Mesin Cuci • Kulkas • Jasa Teknisi Profesional</p>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <button
              onClick={() => setView('store')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${view === 'store' ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Etalase
            </button>
            <button
              onClick={() => setView('history')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${view === 'history' ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Lacak Pesanan
            </button>

            {view !== 'admin' && (
              <button
                onClick={() => setCartOpen(true)}
                className="relative px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 flex items-center gap-1.5"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Keranjang</span>
                {cart.length > 0 && (
                  <span className="bg-amber-400 text-slate-900 text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {cart.reduce((s, i) => s + i.qty, 0)}
                  </span>
                )}
              </button>
            )}

            {currentUser ? (
              <button
                onClick={() => setView(view === 'admin' ? 'store' : 'admin')}
                className="px-3 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">{view === 'admin' ? 'Lihat Toko' : 'Dashboard'}</span>
              </button>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* ==================== STOREFRONT VIEW ==================== */}
      {view === 'store' && (
        <main className="no-print max-w-7xl mx-auto w-full px-4 py-6 flex-1">
          {/* Hero */}
          <div className="rounded-2xl bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 text-white p-6 sm:p-8 mb-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="inline-block bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                Open Access • Pesan Tanpa Login • Teknisi Bergaransi
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Solusi Belanja Elektronik Pendingin & Jasa Repair Panggilan
              </h2>
              <p className="text-sky-100 text-sm max-w-2xl">
                Jual unit baru AC, Mesin Cuci, Kulkas bergaransi resmi sekaligus booking teknisi cuci AC, isi freon, dan perbaikan langsung ke rumah Anda.
              </p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-xl p-4 text-xs space-y-1.5 min-w-[220px]">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> Hotline: {settings.storePhone}</div>
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Garansi Servis 14-30 Hari</div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Kunjungan Teknisi Terjadwal</div>
            </div>
          </div>

          {/* Search & Categories */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 items-stretch sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {['Semua', 'AC', 'Mesin Cuci', 'Kulkas', 'Jasa Repair'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari AC, kulkas, cuci AC..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img src={p.gambar} alt={p.nama} className="w-full h-full object-cover" />
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${p.isJasa ? 'bg-amber-500 text-white' : 'bg-sky-600 text-white'}`}>
                    {p.kategori}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-semibold text-slate-900 text-sm line-clamp-2 mb-1">{p.nama}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-3 flex-1">{p.deskripsi}</p>
                  <div className="text-xs text-emerald-700 font-medium mb-2 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {p.garansi}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-base font-bold text-sky-700">{formatRp(p.harga)}</span>
                    <span className="text-xs text-slate-500">
                      {p.isJasa ? 'Tersedia' : `Stok: ${p.stok}`}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setDetailProduct(p)}
                      className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {p.isJasa ? 'Isi Keluhan & Pesan' : 'Detail'}
                    </button>
                    <button
                      disabled={!p.isJasa && p.stok <= 0}
                      onClick={() => (p.isJasa ? setDetailProduct(p) : addToCart(p))}
                      className="flex-1 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 disabled:bg-slate-300"
                    >
                      + Keranjang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ==================== ORDER HISTORY VIEW (OPEN ACCESS) ==================== */}
      {view === 'history' && (
        <main className="no-print max-w-4xl mx-auto w-full px-4 py-8 flex-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Lacak Riwayat Pesanan & Jadwal Teknisi</h2>
            <p className="text-sm text-slate-500 mb-4">Masukkan Nomor HP/WhatsApp, Email, atau Nomor Invoice tanpa perlu login.</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Contoh: 081234567891 atau INV-2026..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {historyQuery.trim() && matchedHistory.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
              Tidak ditemukan transaksi dengan kata kunci tersebut.
            </div>
          )}

          <div className="space-y-4">
            {matchedHistory.map((trx) => {
              const stepIdx = STATUS_STEPS.indexOf(trx.statusOrder);
              return (
                <div key={trx.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-4">
                    <div>
                      <span className="font-bold text-sky-700">{trx.invoiceNo}</span>
                      <span className="text-xs text-slate-500 ml-2">{new Date(trx.tanggal).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${trx.statusBayar === 'Lunas' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {trx.statusBayar}
                      </span>
                      <button
                        onClick={() => setActiveInvoice(trx)}
                        className="text-xs font-semibold text-sky-700 hover:underline flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" /> Lihat Invoice PDF
                      </button>
                    </div>
                  </div>

                  {/* Progress Stepper */}
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {STATUS_STEPS.map((step, idx) => (
                      <div key={step} className={`p-2 rounded-xl text-center text-xs font-semibold border ${idx <= stepIdx ? 'bg-sky-50 border-sky-300 text-sky-700' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                        {step}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-slate-600 space-y-1 mb-3">
                    <div><strong>Jadwal Kunjungan:</strong> {trx.jadwalKunjungan}</div>
                    <div><strong>Catatan Teknis:</strong> {trx.catatanTeknis}</div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1">
                    {(trx.items || []).map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{it.nama} × {it.qty}</span>
                        <span className="font-semibold">{formatRp(it.harga * it.qty)}</span>
                      </div>
                    ))}
                    <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between font-bold text-sm text-slate-900">
                      <span>Total</span>
                      <span>{formatRp(trx.total)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* ==================== ADMIN DASHBOARD VIEW ==================== */}
      {view === 'admin' && currentUser && (
        <div className="no-print max-w-7xl mx-auto w-full px-4 py-6 flex-1 flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-60 shrink-0 bg-white rounded-2xl border border-slate-200 p-4 h-fit shadow-sm">
            <div className="pb-4 mb-4 border-b border-slate-100">
              <p className="font-bold text-slate-900 text-sm">{currentUser.nama}</p>
              <span className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                {currentUser.role}
              </span>
            </div>
            <nav className="space-y-1">
              {[
                { key: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
                { key: 'produk', label: 'Produk & Jasa', icon: Package },
                { key: 'transaksi', label: 'E-Kasir & Order', icon: Receipt },
                { key: 'crm', label: 'CRM Customer', icon: Users },
                { key: 'laporan', label: 'Laporan Penjualan', icon: BarChart3 },
                { key: 'rbac', label: 'Hak Akses (RBAC)', icon: Lock },
                { key: 'integrasi', label: 'Integrasi & Log', icon: Settings }
              ].map((item) => {
                const allowed = currentUser.role === 'Owner' || currentUser.permissions?.[item.key];
                if (!allowed) return null;
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => setAdminTab(item.key)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      adminTab === item.key ? 'bg-sky-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <button
              onClick={() => { setCurrentUser(null); setView('store'); }}
              className="mt-6 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" /> Keluar
            </button>
          </aside>

          {/* Main Admin Content */}
          <section className="flex-1 space-y-6">
            {adminTab === 'dashboard' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-slate-500">Total Pendapatan</p>
                    <p className="text-xl font-bold text-slate-900 mt-1">{formatRp(totalRevenue)}</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-slate-500">Total Transaksi</p>
                    <p className="text-xl font-bold text-sky-700 mt-1">{transactions.length}</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-slate-500">Total Pelanggan (CRM)</p>
                    <p className="text-xl font-bold text-emerald-700 mt-1">{customers.length}</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-slate-500">Katalog Produk & Jasa</p>
                    <p className="text-xl font-bold text-amber-600 mt-1">{products.length}</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Penjualan Berdasarkan Kategori</h3>
                  <div className="space-y-4">
                    {salesByCategory.map((row) => (
                      <div key={row.kategori}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-slate-700">{row.kategori}</span>
                          <span className="font-bold text-slate-900">{formatRp(row.total)}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-sky-600 rounded-full transition-all" style={{ width: `${row.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {adminTab === 'produk' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">Manajemen Produk & Jasa Repair</h3>
                  <button
                    onClick={() => {
                      setEditingProduct(null);
                      setProdForm({ nama: '', kategori: 'AC', harga: '', stok: '10', garansi: 'Garansi Resmi 1 Thn', deskripsi: '', gambar: '', aktif: true });
                      setProductModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Tambah Item
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                      <tr>
                        <th className="p-3">Nama Produk/Jasa</th>
                        <th className="p-3">Kategori</th>
                        <th className="p-3">Harga</th>
                        <th className="p-3">Stok</th>
                        <th className="p-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="p-3 font-medium text-slate-900">{p.nama}</td>
                          <td className="p-3">{p.kategori}</td>
                          <td className="p-3 font-semibold">{formatRp(p.harga)}</td>
                          <td className="p-3">{p.isJasa ? 'Jasa' : p.stok}</td>
                          <td className="p-3 flex gap-2">
                            <button
                              onClick={() => {
                                setEditingProduct(p);
                                setProdForm({ ...p, harga: String(p.harga), stok: String(p.stok) });
                                setProductModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'transaksi' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">E-Kasir & Manajemen Pesanan</h3>
                <div className="space-y-4">
                  {transactions.map((t) => (
                    <div key={t.id} className="border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row justify-between gap-4">
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sky-700">{t.invoiceNo}</span>
                          <span className="text-xs text-slate-500">{new Date(t.tanggal).toLocaleString('id-ID')}</span>
                        </div>
                        <p className="font-semibold text-slate-900">{t.customerNama} • {t.customerHp}</p>
                        <p className="text-xs text-slate-500">{t.customerAlamat}</p>
                        <p className="text-xs text-slate-600"><strong>Jadwal:</strong> {t.jadwalKunjungan} | <strong>Catatan:</strong> {t.catatanTeknis}</p>
                        <p className="text-xs text-slate-600"><strong>Bayar:</strong> {t.metodeBayar} ({t.buktiTransfer}) — <span className="font-bold text-slate-900">{formatRp(t.total)}</span></p>
                      </div>
                      <div className="flex flex-col gap-2 min-w-[210px]">
                        <select
                          value={t.statusBayar}
                          onChange={(e) => handleUpdateOrderStatus(t.id, t.statusOrder, e.target.value)}
                          className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium"
                        >
                          <option value="Menunggu Verifikasi">Bayar: Menunggu Verifikasi</option>
                          <option value="Lunas">Bayar: Lunas</option>
                          <option value="Dibatalkan">Bayar: Dibatalkan</option>
                        </select>
                        <select
                          value={t.statusOrder}
                          onChange={(e) => handleUpdateOrderStatus(t.id, e.target.value, t.statusBayar)}
                          className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium"
                        >
                          {STATUS_STEPS.map((s) => (
                            <option key={s} value={s}>Status: {s}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => setActiveInvoice(t)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1"
                        >
                          <Printer className="w-3.5 h-3.5" /> Cetak Invoice
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'crm' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Database Pelanggan (CRM)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                      <tr>
                        <th className="p-3">Nama Pelanggan</th>
                        <th className="p-3">HP / WhatsApp</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Total Order</th>
                        <th className="p-3">Total Belanja</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {customers.map((c, idx) => (
                        <tr key={idx}>
                          <td className="p-3 font-medium text-slate-900">{c.nama}</td>
                          <td className="p-3">{c.hp}</td>
                          <td className="p-3">{c.email || '-'}</td>
                          <td className="p-3">{c.totalOrder}x</td>
                          <td className="p-3 font-bold text-emerald-700">{formatRp(c.totalBelanja)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'laporan' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">Laporan Penjualan & Ekspor</h3>
                  <button
                    onClick={exportCsv}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {salesByCategory.map((s) => (
                    <div key={s.kategori} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
                      <span className="font-semibold text-slate-700">{s.kategori}</span>
                      <span className="font-bold text-sky-700">{formatRp(s.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'rbac' && currentUser.role === 'Owner' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Pengaturan Hak Akses Admin (RBAC)</h3>
                <div className="space-y-4">
                  {admins.filter((a) => a.role !== 'Owner').map((adm) => (
                    <div key={adm.id} className="border border-slate-200 rounded-xl p-4">
                      <p className="font-bold text-slate-900">{adm.nama} <span className="text-xs font-normal text-slate-500">({adm.email})</span></p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
                        {['dashboard', 'produk', 'transaksi', 'crm', 'laporan', 'integrasi'].map((perm) => (
                          <label key={perm} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={!!adm.permissions?.[perm]}
                              onChange={() => toggleAdminPerm(adm.id, perm)}
                              className="rounded border-slate-300 text-sky-600"
                            />
                            <span className="capitalize">{perm}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'integrasi' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-900">Pengaturan Payment Gateway & WhatsApp Gateway</h3>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm">Aktifkan Payment Gateway Otomatis (QRIS / VA)</p>
                      <p className="text-xs text-slate-500">Jika nonaktif, customer diarahkan ke upload bukti transfer manual.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!settings.paymentGatewayActive}
                      onChange={(e) => handleSaveSettings({ ...settings, paymentGatewayActive: e.target.checked })}
                      className="w-5 h-5"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm">Aktifkan WhatsApp Gateway</p>
                      <p className="text-xs text-slate-500">Mengirim notifikasi otomatis ke endpoint API WA saat order/status berubah.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!settings.waGatewayActive}
                      onChange={(e) => handleSaveSettings({ ...settings, waGatewayActive: e.target.checked })}
                      className="w-5 h-5"
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Info Rekening Transfer Manual</label>
                      <input
                        type="text"
                        value={settings.bankInfo || ''}
                        onChange={(e) => setSettings({ ...settings, bankInfo: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Nomor WA Hotline Toko</label>
                      <input
                        type="text"
                        value={settings.storePhone || ''}
                        onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => handleSaveSettings(settings)}
                    className="px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
                  >
                    Simpan Pengaturan
                  </button>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2"><Bell className="w-4 h-4" /> Log Notifikasi Otomatis</h3>
                  {logs.length === 0 ? (
                    <p className="text-xs text-slate-500">Belum ada log notifikasi.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
                      {logs.map((l) => (
                        <div key={l.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex justify-between gap-2">
                          <div>
                            <span className="font-bold text-slate-800">[{l.kanal}] {l.event}</span> → {l.tujuan}
                            <p className="text-slate-600 mt-0.5">{l.pesan}</p>
                          </div>
                          <span className="text-emerald-700 font-semibold shrink-0">{l.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== MODAL DETAIL PRODUK / JASA ==================== */}
      {detailProduct && (
        <div className="no-print fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-xl">
            <div className="relative h-52 bg-slate-100">
              <img src={detailProduct.gambar} alt={detailProduct.nama} className="w-full h-full object-cover" />
              <button onClick={() => setDetailProduct(null)} className="absolute top-3 right-3 bg-white/90 p-1.5 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700">{detailProduct.kategori}</span>
              <h3 className="text-lg font-bold text-slate-900">{detailProduct.nama}</h3>
              <p className="text-sm text-slate-600">{detailProduct.deskripsi}</p>
              <p className="text-xl font-bold text-sky-700">{formatRp(detailProduct.harga)}</p>

              {detailProduct.isJasa && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2">
                  <p className="text-xs font-bold text-amber-800">Detail Unit untuk Teknisi (Wajib/Disarankan):</p>
                  <input
                    type="text"
                    value={repairUnit}
                    onChange={(e) => setRepairUnit(e.target.value)}
                    placeholder="Merk & Tipe Unit (mis. AC Daikin 1 PK / Kulkas Sharp 2 Pintu)"
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 text-xs bg-white"
                  />
                  <textarea
                    rows={2}
                    value={repairIssue}
                    onChange={(e) => setRepairIssue(e.target.value)}
                    placeholder="Keluhan kerusakan (mis. tidak dingin, bocor air, kode error E4)"
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 text-xs bg-white"
                  />
                </div>
              )}

              <button
                onClick={() => {
                  const note = detailProduct.isJasa
                    ? [repairUnit, repairIssue].filter(Boolean).join(' - ')
                    : '';
                  addToCart(detailProduct, note);
                }}
                className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700"
              >
                Masukkan ke Keranjang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CART DRAWER ==================== */}
      {cartOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-xl">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> Keranjang Belanja</h3>
              <button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-12">Keranjang masih kosong.</p>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl border border-slate-200 flex justify-between gap-3">
                    <div className="text-sm">
                      <p className="font-semibold text-slate-900">{item.nama}</p>
                      {item.catatan && <p className="text-xs text-amber-700 mt-0.5">Catatan: {item.catatan}</p>}
                      <p className="text-xs font-bold text-sky-700 mt-1">{formatRp(item.harga)}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => updateCartQty(idx, -1)} className="p-1 rounded bg-slate-100"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateCartQty(idx, 1)} className="p-1 rounded bg-slate-100"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-4 border-t border-slate-200 space-y-3">
              <div className="flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-sky-700">{formatRp(cartTotal)}</span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                className="w-full py-3 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700 disabled:bg-slate-300"
              >
                Lanjut ke Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CHECKOUT MODAL ==================== */}
      {checkoutOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleCheckoutSubmit} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl my-8">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Checkout & Jadwal Kunjungan</h3>
              <button type="button" onClick={() => setCheckoutOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Nama Lengkap" value={checkoutForm.nama} onChange={(e) => setCheckoutForm({ ...checkoutForm, nama: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="No. HP / WhatsApp" value={checkoutForm.hp} onChange={(e) => setCheckoutForm({ ...checkoutForm, hp: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            </div>
            <input type="email" placeholder="Email (untuk notifikasi invoice)" value={checkoutForm.email} onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <textarea required rows={2} placeholder="Alamat Lengkap Pengiriman / Lokasi Servis" value={checkoutForm.alamat} onChange={(e) => setCheckoutForm({ ...checkoutForm, alamat: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Tanggal Kunjungan / Kirim</label>
                <input type="date" value={checkoutForm.jadwalTanggal} onChange={(e) => setCheckoutForm({ ...checkoutForm, jadwalTanggal: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Sesi Waktu</label>
                <select value={checkoutForm.jadwalSesi} onChange={(e) => setCheckoutForm({ ...checkoutForm, jadwalSesi: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">
                  <option>Pagi (09:00 - 12:00)</option>
                  <option>Siang (13:00 - 16:00)</option>
                  <option>Sore (16:00 - 18:30)</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 space-y-2 border border-slate-200">
              <label className="block text-xs font-bold text-slate-700">Metode Pembayaran</label>
              <select
                value={checkoutForm.metodeBayar}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, metodeBayar: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                {settings.paymentGatewayActive && <option value="QRIS / VA Otomatis">QRIS / Virtual Account (Otomatis)</option>}
                <option value="Transfer Manual">Transfer Bank Manual</option>
                <option value="Bayar di Tempat (COD / Setelah Servis)">Bayar di Tempat (COD / Setelah Servis)</option>
              </select>
              {checkoutForm.metodeBayar === 'Transfer Manual' && (
                <div className="text-xs text-slate-600 space-y-1.5 pt-1">
                  <p>Transfer ke: <strong>{settings.bankInfo}</strong></p>
                  <input
                    type="text"
                    placeholder="Nama Pengirim / Referensi Bukti Transfer"
                    value={checkoutForm.buktiTransfer}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, buktiTransfer: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-between items-center font-bold text-base pt-2 border-t border-slate-200">
              <span>Total Bayar</span>
              <span className="text-sky-700">{formatRp(cartTotal)}</span>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700">
              {loading ? 'Memproses Pesanan...' : 'Buat Pesanan & Terbitkan Invoice'}
            </button>
          </form>
        </div>
      )}

      {/* ==================== INVOICE MODAL (PRINTABLE PDF) ==================== */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl my-8">
            <div className="flex justify-between items-start border-b border-slate-200 pb-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">INVOICE RESMI</h3>
                <p className="text-sm font-semibold text-sky-700">{activeInvoice.invoiceNo}</p>
                <p className="text-xs text-slate-500">E-TOKO Dingin & Repair • {settings.storePhone}</p>
              </div>
              <button onClick={() => setActiveInvoice(null)} className="no-print p-1 rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="text-xs text-slate-700 space-y-1 mb-4">
              <p><strong>Pelanggan:</strong> {activeInvoice.customerNama} ({activeInvoice.customerHp})</p>
              <p><strong>Alamat:</strong> {activeInvoice.customerAlamat}</p>
              <p><strong>Jadwal Kunjungan:</strong> {activeInvoice.jadwalKunjungan}</p>
              <p><strong>Catatan Teknis:</strong> {activeInvoice.catatanTeknis}</p>
              <p><strong>Metode & Status Bayar:</strong> {activeInvoice.metodeBayar} — <strong>{activeInvoice.statusBayar}</strong></p>
            </div>
            <table className="w-full text-xs border-t border-b border-slate-200 my-4">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2">Item</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(activeInvoice.items || []).map((it, idx) => (
                  <tr key={idx}>
                    <td className="py-2">{it.nama}</td>
                    <td className="py-2 text-center">{it.qty}</td>
                    <td className="py-2 text-right font-semibold">{formatRp(it.harga * it.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between font-bold text-base text-slate-900 mb-6">
              <span>Total Tagihan</span>
              <span className="text-sky-700">{formatRp(activeInvoice.total)}</span>
            </div>
            <div className="no-print flex gap-2">
              <button onClick={() => window.print()} className="flex-1 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 flex items-center justify-center gap-2">
                <Printer className="w-4 h-4" /> Cetak / Simpan PDF
              </button>
              <button onClick={() => setActiveInvoice(null)} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADMIN LOGIN MODAL ==================== */}
      {loginModalOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleLogin} className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Login Dashboard Admin</h3>
              <button type="button" onClick={() => setLoginModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <input required type="email" placeholder="Email Admin / Owner" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
            <input required type="password" placeholder="Password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700">Masuk</button>
            <div className="pt-2 border-t border-slate-100 flex gap-2">
              <button type="button" onClick={() => { setLoginEmail('owner@etoko.id'); setLoginPass('owner123'); }} className="flex-1 py-1.5 rounded-lg bg-slate-100 text-xs font-medium hover:bg-slate-200">
                Isi Demo Owner
              </button>
              <button type="button" onClick={() => { setLoginEmail('admin@etoko.id'); setLoginPass('admin123'); }} className="flex-1 py-1.5 rounded-lg bg-slate-100 text-xs font-medium hover:bg-slate-200">
                Isi Demo Admin
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== PRODUCT FORM MODAL ==================== */}
      {productModalOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900">{editingProduct ? 'Edit Produk / Jasa' : 'Tambah Produk / Jasa'}</h3>
              <button type="button" onClick={() => setProductModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <input required placeholder="Nama Produk / Jasa" value={prodForm.nama} onChange={(e) => setProdForm({ ...prodForm, nama: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <select value={prodForm.kategori} onChange={(e) => setProdForm({ ...prodForm, kategori: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm">
                <option value="AC">AC</option>
                <option value="Mesin Cuci">Mesin Cuci</option>
                <option value="Kulkas">Kulkas</option>
                <option value="Jasa Repair">Jasa Repair</option>
              </select>
              <input required type="number" placeholder="Harga (Rp)" value={prodForm.harga} onChange={(e) => setProdForm({ ...prodForm, harga: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder="Stok" value={prodForm.stok} onChange={(e) => setProdForm({ ...prodForm, stok: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="Garansi" value={prodForm.garansi} onChange={(e) => setProdForm({ ...prodForm, garansi: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            </div>
            <input placeholder="URL Foto Produk (opsional)" value={prodForm.gambar} onChange={(e) => setProdForm({ ...prodForm, gambar: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <textarea rows={2} placeholder="Deskripsi singkat" value={prodForm.deskripsi} onChange={(e) => setProdForm({ ...prodForm, deskripsi: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700">Simpan</button>
          </form>
        </div>
      )}

      <footer className="no-print bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © 2026 E-TOKO Dingin & Repair — AC, Mesin Cuci, Kulkas & Jasa Servis • Powered by Next.js (Vercel) & Google Apps Script
      </footer>
    </div>
  );
}
