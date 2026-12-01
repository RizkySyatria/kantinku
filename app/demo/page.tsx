// app/demo/page.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type RoleMode = "cashier" | "owner";
type OwnerSubView =
  | "overview"
  | "products"
  | "inventory"
  | "transactions"
  | "analytics"
  | "reports";

type Product = {
  id: number;
  name: string;
  category_id: number | null;
  price: number;
  stock: number;
  min_stock: number;
  unit: string;
  is_active: boolean;
};

type Category = {
  id: number;
  name: string;
  is_active: boolean;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type PaymentMethod = "cash" | "qris";

type DemoTransaction = {
  transactionId: number;
  transactionCode: string;
  createdAt: string;
  totalAmount: number;
  paymentAmount: number;
  changeAmount: number;
  paymentMethod: PaymentMethod;
  items: { name: string; quantity: number; price: number }[];
};

const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: "Makanan", is_active: true },
  { id: 2, name: "Minuman", is_active: true },
  { id: 3, name: "Snack", is_active: true },
];

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: "Nasi Ayam Geprek", category_id: 1, price: 12000, stock: 15, min_stock: 5, unit: "porsi", is_active: true },
  { id: 2, name: "Mie Goreng Spesial", category_id: 1, price: 10000, stock: 12, min_stock: 5, unit: "porsi", is_active: true },
  { id: 3, name: "Nasi Soto Ayam", category_id: 1, price: 13000, stock: 8, min_stock: 3, unit: "porsi", is_active: true },
  { id: 4, name: "Es Teh Manis Jumbo", category_id: 2, price: 5000, stock: 25, min_stock: 8, unit: "gelas", is_active: true },
  { id: 5, name: "Es Jeruk Segar", category_id: 2, price: 6000, stock: 18, min_stock: 5, unit: "gelas", is_active: true },
  { id: 6, name: "Kopi Susu Gula Aren", category_id: 2, price: 8000, stock: 10, min_stock: 4, unit: "cup", is_active: true },
  { id: 7, name: "Risoles Mayo (2 pcs)", category_id: 3, price: 6000, stock: 14, min_stock: 5, unit: "paket", is_active: true },
  { id: 8, name: "Tahu Crispy Pedas", category_id: 3, price: 7000, stock: 0, min_stock: 5, unit: "porsi", is_active: true },
];

const INITIAL_TRANSACTIONS: DemoTransaction[] = [
  {
    transactionId: 1002,
    transactionCode: "TRX-DEMO-1002",
    createdAt: new Date().toISOString(),
    totalAmount: 34000,
    paymentAmount: 50000,
    changeAmount: 16000,
    paymentMethod: "cash",
    items: [
      { name: "Nasi Ayam Geprek", quantity: 2, price: 12000 },
      { name: "Es Teh Manis Jumbo", quantity: 2, price: 5000 },
    ],
  },
  {
    transactionId: 1001,
    transactionCode: "TRX-DEMO-1001",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    totalAmount: 16000,
    paymentAmount: 16000,
    changeAmount: 0,
    paymentMethod: "qris",
    items: [
      { name: "Mie Goreng Spesial", quantity: 1, price: 10000 },
      { name: "Es Jeruk Segar", quantity: 1, price: 6000 },
    ],
  },
];

const ownerNavigationItems = [
  {
    key: "products" as const,
    title: "Produk & Menu",
    description: "Kelola produk, harga, kategori, dan status produk.",
    icon: "package",
    accent:
      "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15 group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    key: "inventory" as const,
    title: "Persediaan",
    description: "Pantau dan kelola stok barang kantin.",
    icon: "boxes",
    accent:
      "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15 group-hover:bg-teal-600 group-hover:text-white",
  },
  {
    key: "transactions" as const,
    title: "Transaksi",
    description: "Lihat seluruh transaksi penjualan dan riwayat pembayaran.",
    icon: "receipt",
    accent:
      "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/15 group-hover:bg-sky-600 group-hover:text-white",
  },
  {
    key: "analytics" as const,
    title: "Analytics",
    description: "Lihat penjualan, tren, dan produk terlaris.",
    icon: "chart",
    accent:
      "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15 group-hover:bg-amber-600 group-hover:text-white",
  },
  {
    key: "reports" as const,
    title: "Laporan",
    description: "Lihat laporan penjualan dan ekspor data transaksi.",
    icon: "file",
    accent:
      "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15 group-hover:bg-indigo-600 group-hover:text-white",
  },
];

function MenuIcon({ name }: { name: string }) {
  const commonProps = {
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "package":
      return (
        <svg {...commonProps}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="M3 8v8l9 5 9-5V8" />
          <path d="M12 13v8" />
        </svg>
      );
    case "boxes":
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="8" height="7" rx="1" />
          <rect x="13" y="4" width="8" height="7" rx="1" />
          <rect x="3" y="13" width="8" height="7" rx="1" />
          <rect x="13" y="13" width="8" height="7" rx="1" />
        </svg>
      );
    case "receipt":
      return (
        <svg {...commonProps}>
          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
      );
    case "chart":
      return (
        <svg {...commonProps}>
          <path d="M3 3v18h18" />
          <path d="m7 14 4-4 4 3 5-7" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M8 13h8M8 17h8" />
        </svg>
      );
  }
}

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function DemoPage() {
  const [role, setRole] = useState<RoleMode>("cashier");
  const [ownerView, setOwnerView] = useState<OwnerSubView>("overview");

  // Shared Demo State (tersinkron antara Kasir & Owner)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [transactions, setTransactions] =
    useState<DemoTransaction[]>(INITIAL_TRANSACTIONS);

  // State POS Kasir (identik dengan app/cashier/pos/page.tsx)
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchProduct, setSearchProduct] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cartFeedback, setCartFeedback] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [processingPayment, setProcessingPayment] = useState(false);
  const [transactionSuccess, setTransactionSuccess] = useState<{
    transactionId: number;
    transactionCode: string;
    createdAt: string;
    totalAmount: number;
    paymentAmount: number;
    changeAmount: number;
    paymentMethod: PaymentMethod;
    isOffline: boolean;
  } | null>(null);

  // State Form Owner (Tambah Produk Simulasi)
  const [newName, setNewName] = useState("");
  const [newCategoryId, setNewCategoryId] = useState<number>(1);
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("");
  const [newUnit, setNewUnit] = useState("porsi");

  function formatDateTime(value: string) {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date(value));
  }

  // --- LOGIKA POS KASIR ---
  function addToCart(product: Product) {
    setError("");
    setMessage("");

    if (product.stock <= 0) {
      setCartFeedback("");
      setError(`${product.name} sedang habis.`);
      return;
    }

    const existingItem = cart.find((item) => item.product.id === product.id);

    if (existingItem && existingItem.quantity >= product.stock) {
      setCartFeedback("");
      setError(`Stok ${product.name} hanya ${product.stock} ${product.unit}.`);
      return;
    }

    setCart((currentCart) => {
      const currentItem = currentCart.find(
        (item) => item.product.id === product.id
      );
      if (!currentItem) {
        return [...currentCart, { product, quantity: 1 }];
      }
      return currentCart.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });

    const nextQuantity = (existingItem?.quantity ?? 0) + 1;
    setCartFeedback(
      `${product.name} ditambahkan · ${nextQuantity} di keranjang`
    );
  }

  function increaseQuantity(productId: number) {
    setError("");
    setMessage("");

    const selectedItem = cart.find((item) => item.product.id === productId);
    if (!selectedItem) return;

    if (selectedItem.quantity >= selectedItem.product.stock) {
      setError(
        `Stok ${selectedItem.product.name} hanya ${selectedItem.product.stock} ${selectedItem.product.unit}.`
      );
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    setCartFeedback(
      `Jumlah ${selectedItem.product.name} menjadi ${selectedItem.quantity + 1}`
    );
  }

  function decreaseQuantity(productId: number) {
    setError("");
    setMessage("");

    const selectedItem = cart.find((item) => item.product.id === productId);
    if (!selectedItem) return;

    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

    setCartFeedback(
      selectedItem.quantity === 1
        ? `${selectedItem.product.name} dihapus dari keranjang`
        : `Jumlah ${selectedItem.product.name} menjadi ${
            selectedItem.quantity - 1
          }`
    );
  }

  function removeFromCart(productId: number) {
    setError("");
    setMessage("");

    const selectedItem = cart.find((item) => item.product.id === productId);
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId)
    );

    if (selectedItem) {
      setCartFeedback(`${selectedItem.product.name} dihapus dari keranjang`);
    }
  }

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () =>
      cart.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [cart]
  );

  const paymentValue = Number(paymentAmount) || 0;
  const changeAmount =
    paymentValue >= totalAmount ? paymentValue - totalAmount : 0;
  const remainingAmount =
    paymentValue < totalAmount ? totalAmount - paymentValue : 0;
  const isCashPaymentEnough = paymentValue >= totalAmount && totalAmount > 0;
  const isPaymentReady =
    paymentMethod === "qris" ? totalAmount > 0 : isCashPaymentEnough;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (!product.is_active) return false;
      const matchesCategory =
        selectedCategory === null || product.category_id === selectedCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchProduct.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchProduct]);

  function openPayment() {
    if (cart.length === 0) {
      setError("Keranjang masih kosong.");
      return;
    }
    setError("");
    setMessage("");
    setPaymentMethod("cash");
    setPaymentAmount("");
    setShowPayment(true);
  }

  function backToCart() {
    setShowPayment(false);
    setPaymentAmount("");
    setPaymentMethod("cash");
    setError("");
    setMessage("");
  }

  function handlePaymentInput(value: string) {
    const numericValue = value.replace(/\D/g, "");
    setPaymentAmount(numericValue);
    setError("");
    setMessage("");
  }

  function handlePaymentMethodChange(method: PaymentMethod) {
    setPaymentMethod(method);
    setPaymentAmount("");
    setError("");
    setMessage("");
  }

  function handleConfirmPayment() {
    if (processingPayment) return;
    setError("");
    setMessage("");

    if (cart.length === 0) {
      setError("Keranjang masih kosong.");
      return;
    }

    let finalPaymentAmount = 0;
    let finalChangeAmount = 0;

    if (paymentMethod === "cash") {
      if (paymentValue < totalAmount) {
        setError(
          `Uang yang diterima masih kurang ${formatRupiah(remainingAmount)}.`
        );
        return;
      }
      finalPaymentAmount = paymentValue;
      finalChangeAmount = changeAmount;
    } else {
      finalPaymentAmount = totalAmount;
      finalChangeAmount = 0;
    }

    setProcessingPayment(true);

    const nextId = 1000 + transactions.length + 1;
    const transactionCode = `TRX-DEMO-${nextId}`;
    const createdAt = new Date().toISOString();

    setProducts((prev) =>
      prev.map((prod) => {
        const ordered = cart.find((c) => c.product.id === prod.id);
        if (!ordered) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - ordered.quantity) };
      })
    );

    const newTrx: DemoTransaction = {
      transactionId: nextId,
      transactionCode,
      createdAt,
      totalAmount,
      paymentAmount: finalPaymentAmount,
      changeAmount: finalChangeAmount,
      paymentMethod,
      items: cart.map((c) => ({
        name: c.product.name,
        quantity: c.quantity,
        price: c.product.price,
      })),
    };
    setTransactions((prev) => [newTrx, ...prev]);

    setTransactionSuccess({
      transactionId: nextId,
      transactionCode,
      createdAt,
      totalAmount,
      paymentAmount: finalPaymentAmount,
      changeAmount: finalChangeAmount,
      paymentMethod,
      isOffline: false,
    });

    setCart([]);
    setPaymentAmount("");
    setShowPayment(false);
    setCartFeedback("");
    setProcessingPayment(false);
  }

  // --- STATISTIK DINAMIS UNTUK DASHBOARD OWNER ---
  const todayDateStr = new Date().toDateString();

  const todayTransactionsList = useMemo(
    () =>
      transactions.filter(
        (t) => new Date(t.createdAt).toDateString() === todayDateStr
      ),
    [transactions, todayDateStr]
  );

  const salesToday = useMemo(
    () =>
      todayTransactionsList.reduce((sum, t) => sum + Number(t.totalAmount), 0),
    [todayTransactionsList]
  );

  const transactionCountToday = todayTransactionsList.length;

  const productCount = useMemo(
    () => products.filter((p) => p.is_active).length,
    [products]
  );

  const lowStockCount = useMemo(
    () =>
      products.filter((p) => p.is_active && p.stock <= p.min_stock).length,
    [products]
  );

  const topProducts = useMemo(() => {
    const map = new Map<string, { qty: number; revenue: number }>();
    transactions.forEach((trx) => {
      trx.items.forEach((item) => {
        const cur = map.get(item.name) ?? { qty: 0, revenue: 0 };
        map.set(item.name, {
          qty: cur.qty + item.quantity,
          revenue: cur.revenue + item.quantity * item.price,
        });
      });
    });
    return Array.from(map.entries())
      .map(([name, stats]) => ({ name, ...stats }))
      .sort((a, b) => b.qty - a.qty);
  }, [transactions]);

  function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    const priceNum = Number(newPrice);
    const stockNum = Number(newStock);
    if (!newName.trim() || priceNum <= 0 || stockNum < 0) return;

    const created: Product = {
      id: Date.now(),
      name: newName.trim(),
      category_id: newCategoryId,
      price: priceNum,
      stock: stockNum,
      min_stock: 5,
      unit: newUnit.trim() || "porsi",
      is_active: true,
    };

    setProducts((prev) => [created, ...prev]);
    setNewName("");
    setNewPrice("");
    setNewStock("");
  }

  function handleResetDemo() {
    setProducts(INITIAL_PRODUCTS);
    setTransactions(INITIAL_TRANSACTIONS);
    setCart([]);
    setSelectedCategory(null);
    setSearchProduct("");
    setShowPayment(false);
    setTransactionSuccess(null);
    setPaymentAmount("");
    setError("");
    setMessage("");
    setCartFeedback("");
    setOwnerView("overview");
  }

  const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const statistics = [
    {
      label: "Penjualan Hari Ini",
      value: formatRupiah(salesToday),
      note: "Total transaksi selesai",
      icon: "↗",
      cardStyle:
        "border-emerald-700 bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/10",
      labelStyle: "text-emerald-100",
      valueStyle: "text-white",
      noteStyle: "text-emerald-100/90",
      accent: "bg-white/15 text-white ring-1 ring-inset ring-white/25",
    },
    {
      label: "Transaksi",
      value: transactionCountToday.toLocaleString("id-ID"),
      note: "Transaksi hari ini",
      icon: "#",
      cardStyle: "border-slate-200/90 bg-white hover:border-teal-200",
      labelStyle: "text-slate-500",
      valueStyle: "text-slate-900",
      noteStyle: "text-slate-500",
      accent: "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15",
    },
    {
      label: "Produk",
      value: productCount.toLocaleString("id-ID"),
      note: "Produk aktif",
      icon: "□",
      cardStyle: "border-slate-200/90 bg-white hover:border-emerald-200",
      labelStyle: "text-slate-500",
      valueStyle: "text-slate-900",
      noteStyle: "text-slate-500",
      accent:
        "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15",
    },
    {
      label: "Stok Menipis",
      value: lowStockCount.toLocaleString("id-ID"),
      note: lowStockCount > 0 ? "Segera restok" : "Stok aman",
      icon: "!",
      cardStyle:
        lowStockCount > 0
          ? "border-amber-200 bg-amber-50/40 hover:border-amber-300"
          : "border-slate-200/90 bg-white hover:border-slate-300",
      labelStyle: lowStockCount > 0 ? "text-amber-800" : "text-slate-500",
      valueStyle: lowStockCount > 0 ? "text-amber-900" : "text-slate-900",
      noteStyle:
        lowStockCount > 0 ? "font-medium text-amber-700" : "text-slate-500",
      accent:
        lowStockCount > 0
          ? "bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-600/20"
          : "bg-slate-100 text-slate-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* BANNER KONTROL MODE DEMO */}
      <div className="sticky top-0 z-30 border-b border-amber-300 bg-amber-50 px-4 py-2.5 shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-amber-950 sm:text-sm">
            <span className="rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
              Mode Demo
            </span>
            <span>
              Simulasi interaktif lokal (data tidak masuk ke database Supabase).
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5">
              <button
                type="button"
                onClick={() => setRole("cashier")}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                  role === "cashier"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Role: Kasir (POS)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("owner");
                  setOwnerView("overview");
                }}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                  role === "owner"
                    ? "bg-emerald-600 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Role: Owner
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset Data
            </button>

            <Link
              href="/login"
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Masuk Akun Asli
            </Link>

            <Link
              href="/"
              className="rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              Keluar
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          1. TAMPILAN KASIR (UI/UX IDENTIK DENGAN app/cashier/pos/page.tsx)
      ===================================================================== */}
      {role === "cashier" ? (
        transactionSuccess ? (
          <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
              <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">KantinKu</h1>
                  <p className="text-sm text-slate-500">Point of Sale</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Online (Demo)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTransactionSuccess(null);
                    setRole("owner");
                    setOwnerView("overview");
                  }}
                  className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Lihat di Owner
                </button>
              </div>
            </header>

            <div className="mx-auto max-w-xl px-4 py-8">
              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <span className="text-3xl text-green-600">✓</span>
                </div>

                <div className="mt-5 text-center">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Transaksi Berhasil
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Transaksi simulasi telah dicatat dan stok menu diperbarui.
                  </p>
                </div>

                <div className="mt-6 rounded-xl bg-slate-50 p-5 text-center">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Nomor Transaksi
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    {transactionSuccess.transactionCode}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {formatDateTime(transactionSuccess.createdAt)}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Total</span>
                    <span className="font-semibold text-slate-900">
                      {formatRupiah(transactionSuccess.totalAmount)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      Metode Pembayaran
                    </span>
                    <span className="font-semibold text-slate-900">
                      {transactionSuccess.paymentMethod === "cash"
                        ? "Tunai"
                        : "QRIS"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Dibayar</span>
                    <span className="font-semibold text-slate-900">
                      {formatRupiah(transactionSuccess.paymentAmount)}
                    </span>
                  </div>

                  {transactionSuccess.paymentMethod === "cash" && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">Kembalian</span>
                      <span className="font-semibold text-green-600">
                        {formatRupiah(transactionSuccess.changeAmount)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-8 grid gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTransactionSuccess(null);
                      setShowPayment(false);
                      setPaymentMethod("cash");
                      setPaymentAmount("");
                      setError("");
                      setMessage("");
                    }}
                    className="cursor-pointer rounded-xl bg-slate-900 px-4 py-4 font-semibold text-white hover:bg-slate-800"
                  >
                    Transaksi Baru
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTransactionSuccess(null);
                      setRole("owner");
                      setOwnerView("overview");
                    }}
                    className="cursor-pointer rounded-xl border border-slate-300 px-4 py-4 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cek Dashboard Owner
                  </button>
                </div>
              </div>
            </div>
          </main>
        ) : (
          <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">KantinKu</h1>
                  <p className="text-sm text-slate-500">Point of Sale</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Online
                    </span>
                  </div>
                </div>

                <div className="mt-2 hidden sm:block">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Semua transaksi sudah tersinkron
                  </span>
                </div>

                <Link
                  href="/"
                  className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Kembali
                </Link>
              </div>
            </header>

            <div className="mx-auto max-w-7xl px-4 py-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  {showPayment ? "Pembayaran" : "Transaksi Baru"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {showPayment
                    ? "Pilih metode pembayaran pelanggan."
                    : "Pilih produk untuk dimasukkan ke keranjang."}
                </p>
              </div>

              {error && (
                <div className="mb-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <span className="font-bold">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              {message && (
                <div className="mb-4 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  <span className="font-bold">✓</span>
                  <span>{message}</span>
                </div>
              )}

              {!showPayment ? (
                <div className="grid gap-6 lg:grid-cols-3">
                  {/* PRODUK */}
                  <section className="lg:col-span-2">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">
                            Produk
                          </h3>
                          <p className="text-sm text-slate-500">
                            Produk aktif yang tersedia
                          </p>
                        </div>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                          {products.length} produk
                        </span>
                      </div>

                      <div className="mb-4">
                        <input
                          type="search"
                          value={searchProduct}
                          onChange={(event) =>
                            setSearchProduct(event.target.value)
                          }
                          placeholder="Cari nama produk..."
                          aria-label="Cari produk"
                          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                        />
                      </div>

                      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(null)}
                          className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                            selectedCategory === null
                              ? "bg-slate-900 text-white"
                              : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          Semua
                        </button>

                        {categories.map((category) => (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => setSelectedCategory(category.id)}
                            className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                              selectedCategory === category.id
                                ? "bg-slate-900 text-white"
                                : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {category.name}
                          </button>
                        ))}
                      </div>

                      {filteredProducts.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
                          <p className="font-medium text-slate-700">
                            Produk tidak ditemukan.
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            Coba gunakan kata kunci lain atau pilih kategori berbeda.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                          {filteredProducts.map((product) => {
                            const isOutOfStock = product.stock <= 0;
                            const cartItem = cart.find(
                              (item) => item.product.id === product.id
                            );

                            return (
                              <button
                                key={product.id}
                                type="button"
                                onClick={() => addToCart(product)}
                                disabled={isOutOfStock}
                                aria-label={`Tambahkan ${product.name} ke keranjang`}
                                className={`group relative min-h-36 rounded-2xl border p-4 text-left transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 active:scale-[0.98] ${
                                  isOutOfStock
                                    ? "cursor-not-allowed border-slate-200 bg-slate-100 opacity-60"
                                    : cartItem
                                    ? "cursor-pointer border-slate-900 bg-slate-50 shadow-sm"
                                    : "cursor-pointer border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md"
                                }`}
                              >
                                <div className="flex min-h-28 flex-col justify-between">
                                  <div>
                                    {cartItem && (
                                      <span className="mb-2 inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                                        {cartItem.quantity} di keranjang
                                      </span>
                                    )}

                                    <h4 className="font-semibold text-slate-900">
                                      {product.name}
                                    </h4>

                                    <p className="mt-1 text-lg font-bold text-slate-900">
                                      {formatRupiah(product.price)}
                                    </p>
                                  </div>

                                  <div className="mt-4 flex items-center justify-between text-xs">
                                    <span className="text-slate-500">
                                      Stok: {product.stock} {product.unit}
                                    </span>

                                    {isOutOfStock && (
                                      <span className="font-semibold text-red-500">
                                        Habis
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </section>

                  {/* KERANJANG */}
                  <section>
                    <div className="sticky top-16 rounded-2xl bg-white p-6 shadow-sm">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">
                            Keranjang
                          </h3>
                          <p className="text-sm text-slate-500">
                            {totalItems} item · {cart.length} jenis produk
                          </p>
                        </div>

                        <span
                          className="flex h-10 min-w-10 items-center justify-center rounded-full bg-slate-900 px-3 text-sm font-bold text-white"
                          aria-live="polite"
                        >
                          {totalItems}
                        </span>

                        {cart.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setCart([]);
                              setError("");
                              setMessage("");
                              setCartFeedback("Keranjang berhasil dikosongkan");
                            }}
                            className="cursor-pointer text-sm font-medium text-red-500 hover:text-red-600"
                          >
                            Kosongkan
                          </button>
                        )}
                      </div>

                      {cartFeedback && (
                        <div
                          className="mb-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-800"
                          role="status"
                          aria-live="polite"
                        >
                          <span aria-hidden="true">✓</span>
                          <span>{cartFeedback}</span>
                        </div>
                      )}

                      {cart.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
                          <p className="text-sm text-slate-500">
                            Keranjang masih kosong.
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Pilih produk untuk memulai transaksi.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {cart.map((item) => (
                            <div
                              key={item.product.id}
                              className="border-b border-slate-100 pb-4"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="font-medium text-slate-900">
                                    {item.product.name}
                                  </p>
                                  <p className="mt-1 text-sm text-slate-500">
                                    {formatRupiah(item.product.price)}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="cursor-pointer text-xs text-red-500 hover:text-red-600"
                                >
                                  Hapus
                                </button>
                              </div>

                              <div className="mt-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      decreaseQuantity(item.product.id)
                                    }
                                    aria-label={`Kurangi jumlah ${item.product.name}`}
                                    className="flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-slate-300 text-lg font-semibold text-slate-700 transition active:scale-95 active:bg-slate-200 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                                  >
                                    −
                                  </button>

                                  <span className="w-8 text-center font-semibold text-slate-900">
                                    {item.quantity}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      increaseQuantity(item.product.id)
                                    }
                                    aria-label={`Tambah jumlah ${item.product.name}`}
                                    className="flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-slate-300 text-lg font-semibold text-slate-700 transition active:scale-95 active:bg-slate-200 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                                  >
                                    +
                                  </button>
                                </div>

                                <p className="font-semibold text-slate-900">
                                  {formatRupiah(
                                    item.product.price * item.quantity
                                  )}
                                </p>
                              </div>
                            </div>
                          ))}

                          <div className="border-t border-slate-200 pt-4">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Total</span>
                              <span className="text-2xl font-bold text-slate-900">
                                {formatRupiah(totalAmount)}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={openPayment}
                              disabled={cart.length === 0}
                              className="mt-5 w-full cursor-pointer touch-manipulation rounded-xl bg-slate-900 px-4 py-4 font-semibold text-white transition active:scale-[0.99] hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Lanjut Pembayaran
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                </div>
              ) : (
                /* HALAMAN PEMBAYARAN */
                <div className="mx-auto max-w-2xl">
                  <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">Ringkasan Pesanan</p>
                      <div className="mt-3 space-y-2">
                        {cart.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex justify-between gap-4 text-sm"
                          >
                            <span className="text-slate-600">
                              {item.product.name} × {item.quantity}
                            </span>
                            <span className="font-medium text-slate-900">
                              {formatRupiah(item.product.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 border-t border-slate-200 pt-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-slate-600">
                            Total Pembayaran
                          </span>
                          <span className="text-2xl font-bold text-slate-900">
                            {formatRupiah(totalAmount)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* METODE PEMBAYARAN */}
                    <div className="mt-6">
                      <p className="mb-3 text-sm font-semibold text-slate-700">
                        Metode Pembayaran
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => handlePaymentMethodChange("cash")}
                          className={`cursor-pointer rounded-xl border px-4 py-4 text-left transition ${
                            paymentMethod === "cash"
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <p className="font-semibold">Tunai</p>
                          <p
                            className={`mt-1 text-xs ${
                              paymentMethod === "cash"
                                ? "text-slate-300"
                                : "text-slate-500"
                            }`}
                          >
                            Pembayaran dengan uang tunai
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => handlePaymentMethodChange("qris")}
                          className={`cursor-pointer rounded-xl border px-4 py-4 text-left transition ${
                            paymentMethod === "qris"
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <p className="font-semibold">QRIS</p>
                          <p
                            className={`mt-1 text-xs ${
                              paymentMethod === "qris"
                                ? "text-slate-300"
                                : "text-slate-500"
                            }`}
                          >
                            Pembayaran melalui QRIS
                          </p>
                        </button>
                      </div>
                    </div>

                    {/* PEMBAYARAN TUNAI */}
                    {paymentMethod === "cash" && (
                      <>
                        <div className="mt-6">
                          <label
                            htmlFor="paymentAmount"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Uang Diterima
                          </label>

                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                              Rp
                            </span>

                            <input
                              id="paymentAmount"
                              type="text"
                              inputMode="numeric"
                              value={
                                paymentAmount
                                  ? Number(paymentAmount).toLocaleString("id-ID")
                                  : ""
                              }
                              onChange={(event) =>
                                handlePaymentInput(event.target.value)
                              }
                              placeholder="Masukkan uang pelanggan"
                              className="w-full rounded-xl border border-slate-300 py-4 pl-12 pr-4 text-xl font-semibold text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
                            />
                          </div>
                        </div>

                        <div
                          className={`mt-5 rounded-xl p-5 ${
                            paymentValue === 0
                              ? "bg-slate-50"
                              : isCashPaymentEnough
                              ? "bg-green-50"
                              : "bg-red-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-sm font-medium ${
                                paymentValue === 0
                                  ? "text-slate-500"
                                  : isCashPaymentEnough
                                  ? "text-green-700"
                                  : "text-red-700"
                              }`}
                            >
                              {paymentValue === 0
                                ? "Kembalian"
                                : isCashPaymentEnough
                                ? "Kembalian"
                                : "Uang Masih Kurang"}
                            </span>

                            <span
                              className={`text-2xl font-bold ${
                                paymentValue === 0
                                  ? "text-slate-700"
                                  : isCashPaymentEnough
                                  ? "text-green-700"
                                  : "text-red-700"
                              }`}
                            >
                              {paymentValue === 0
                                ? "Rp0"
                                : isCashPaymentEnough
                                ? formatRupiah(changeAmount)
                                : formatRupiah(remainingAmount)}
                            </span>
                          </div>
                        </div>
                      </>
                    )}

                    {/* PEMBAYARAN QRIS */}
                    {paymentMethod === "qris" && (
                      <div className="mt-6">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
                          <p className="font-semibold text-slate-900">
                            Pembayaran QRIS
                          </p>
                          <p className="mt-2 text-sm text-slate-500">
                            Minta pelanggan melakukan pembayaran menggunakan QRIS
                            kantin.
                          </p>

                          <div className="mx-auto mt-5 flex h-48 w-48 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white">
                            <div className="text-center">
                              <p className="text-3xl">▦</p>
                              <p className="mt-2 text-xs text-slate-400">
                                QRIS Kantin
                              </p>
                              <p className="text-xs text-slate-400">
                                akan ditampilkan di sini
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 rounded-xl bg-white p-4">
                            <p className="text-sm text-slate-500">
                              Total yang harus dibayar
                            </p>
                            <p className="mt-1 text-2xl font-bold text-slate-900">
                              {formatRupiah(totalAmount)}
                            </p>
                          </div>

                          <p className="mt-4 text-xs text-slate-500">
                            Pastikan pembayaran QRIS sudah diterima sebelum
                            menekan tombol Bayar.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* TOMBOL */}
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={backToCart}
                        className="cursor-pointer rounded-xl border border-slate-300 px-4 py-4 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Kembali ke Keranjang
                      </button>

                      <button
                        type="button"
                        onClick={handleConfirmPayment}
                        disabled={!isPaymentReady || processingPayment}
                        className="cursor-pointer touch-manipulation rounded-xl bg-slate-900 px-4 py-4 font-semibold text-white transition active:scale-[0.99] hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {paymentMethod === "qris" ? "Konfirmasi QRIS" : "Bayar"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        )
      ) : (
        /* =====================================================================
            2. TAMPILAN OWNER (UI/UX IDENTIK DENGAN app/owner/page.tsx)
        ===================================================================== */
        <main className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900">
          <header className="sticky top-12 z-20 border-b border-emerald-100/80 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-lg font-bold text-white shadow-sm shadow-emerald-700/20">
                  <img
                    src="/icons/logo.png"
                    alt="Logo KantinKu"
                    className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-sm"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                      KantinKu
                    </h1>
                    <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 sm:inline-block">
                      Owner
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Dashboard Operasional
                  </p>
                </div>
              </div>

              <Link
                href="/"
                className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:px-4"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                </svg>
                <span>Keluar</span>
              </Link>
            </div>
          </header>

          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {/* Banner Sambutan Owner */}
            <section className="mb-7 rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 p-5 shadow-sm sm:mb-8 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Ringkasan Operasional
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Selamat datang, Pengelola Kantin Kampus B
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                    Pantau kinerja penjualan dan kelola operasional kantin dari
                    satu tempat.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-emerald-200/80 bg-white/90 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-2xs sm:self-center">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{todayLabel}</span>
                </div>
              </div>
            </section>

            {/* 4 Kartu Statistik Ringkasan Hari Ini */}
            <section aria-label="Statistik kantin">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  Ringkasan Hari Ini
                </h3>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Live Hari Ini
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {statistics.map((item) => (
                  <article
                    key={item.label}
                    className={`min-w-0 rounded-2xl border p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${item.cardStyle}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-xs font-medium leading-5 sm:text-sm ${item.labelStyle}`}
                      >
                        {item.label}
                      </p>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base font-bold ${item.accent}`}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    </div>

                    <p
                      className={`mt-4 break-words text-xl font-bold tracking-tight sm:text-2xl ${item.valueStyle}`}
                    >
                      {item.value}
                    </p>
                    <p className={`mt-1 text-xs leading-5 ${item.noteStyle}`}>
                      {item.note}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Sub-View Interaktif saat salah satu Menu Manajemen diklik */}
            {ownerView !== "overview" && (
              <section className="mt-8 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                      Pratinjau Modul Demo
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {
                        ownerNavigationItems.find((n) => n.key === ownerView)
                          ?.title
                      }
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOwnerView("overview")}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Tutup Pratinjau Modul
                  </button>
                </div>

                {/* MODUL PRODUK & PERSEDIAAN */}
                {(ownerView === "products" || ownerView === "inventory") && (
                  <div className="space-y-5">
                    {ownerView === "products" && (
                      <form
                        onSubmit={handleAddProduct}
                        className="grid gap-2.5 rounded-xl bg-slate-50 p-4 sm:grid-cols-12"
                      >
                        <input
                          type="text"
                          required
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          placeholder="Nama menu baru..."
                          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-4"
                        />
                        <select
                          value={newCategoryId}
                          onChange={(e) =>
                            setNewCategoryId(Number(e.target.value))
                          }
                          className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-2"
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          required
                          min={500}
                          step={500}
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          placeholder="Harga (Rp)"
                          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-2"
                        />
                        <input
                          type="number"
                          required
                          min={0}
                          value={newStock}
                          onChange={(e) => setNewStock(e.target.value)}
                          placeholder="Stok"
                          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-2"
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 sm:col-span-2"
                        >
                          + Tambah Menu
                        </button>
                      </form>
                    )}

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <tr>
                            <th className="px-3 py-2.5">Produk</th>
                            <th className="px-3 py-2.5">Harga</th>
                            <th className="px-3 py-2.5">Stok</th>
                            <th className="px-3 py-2.5">Status</th>
                            <th className="px-3 py-2.5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {products.map((p) => (
                            <tr key={p.id}>
                              <td className="px-3 py-2.5 font-semibold text-slate-900">
                                {p.name}
                              </td>
                              <td className="px-3 py-2.5 text-slate-700">
                                {formatRupiah(p.price)}
                              </td>
                              <td className="px-3 py-2.5 font-semibold">
                                {p.stock} {p.unit}
                              </td>
                              <td className="px-3 py-2.5">
                                {p.stock <= p.min_stock ? (
                                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                                    Stok Menipis
                                  </span>
                                ) : (
                                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                    Aman
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProducts((prev) =>
                                      prev.map((item) =>
                                        item.id === p.id
                                          ? { ...item, stock: item.stock + 5 }
                                          : item
                                      )
                                    )
                                  }
                                  className="cursor-pointer rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                                >
                                  +5 Restok
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* MODUL TRANSAKSI & LAPORAN */}
                {(ownerView === "transactions" || ownerView === "reports") && (
                  <div className="space-y-3">
                    {transactions.map((trx) => (
                      <div
                        key={trx.transactionId}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {trx.transactionCode}
                            </span>
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                              {trx.paymentMethod === "cash" ? "Tunai" : "QRIS"}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {trx.items
                              .map((i) => `${i.name} (${i.quantity}x)`)
                              .join(", ")}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {formatDateTime(trx.createdAt)}
                          </p>
                        </div>
                        <p className="text-base font-bold text-emerald-700">
                          {formatRupiah(trx.totalAmount)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* MODUL ANALYTICS */}
                {ownerView === "analytics" && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      Peringkat produk terlaris berdasarkan transaksi simulasi:
                    </p>
                    {topProducts.map((tp, idx) => (
                      <div
                        key={tp.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
                            #{idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {tp.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              Terjual {tp.qty} item
                            </p>
                          </div>
                        </div>
                        <p className="text-sm font-bold text-emerald-700">
                          {formatRupiah(tp.revenue)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 5 Kartu Menu Manajemen (Identik dengan app/owner/page.tsx) */}
            <section className="mt-8 sm:mt-10">
              <div className="mb-4">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  Menu Manajemen
                </h3>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Pilih menu untuk mengelola dan memantau kegiatan kantin.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                {ownerNavigationItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setOwnerView(item.key)}
                    className="group flex min-h-28 w-full cursor-pointer items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.99] sm:min-h-32 sm:p-5"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${item.accent}`}
                    >
                      <MenuIcon name={item.icon} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 transition-colors group-hover:text-emerald-800">
                          {item.title}
                        </span>
                        <svg
                          className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-600"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                      <span className="mt-1.5 block text-sm leading-5 text-slate-600">
                        {item.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <footer className="mt-8 border-t border-slate-200/80 py-5 text-center sm:mt-10">
              <p className="text-xs text-slate-500">
                KantinKu · Platform Manajemen Kantin Kampus
              </p>
            </footer>
          </div>
        </main>
      )}
    </div>
  );
}