tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif']
            },
            colors: {
                highland: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                    950: '#022c22'
                },
                ambergold: {
                    400: '#fbbf24',
                    500: '#f59e0b',
                    600: '#d97706'
                }
            }
        }
    }
};

// Konfigurasi Identitas Toko & Kontak Resmi
const STORE_PROFILE = {
    brandName: "Puncak Jaya Local Store — Newanakc Official",
    founder: "Ulla",
    location: "Mulia, Puncak Jaya, Papua",
    whatsappDisplay: "082299935062",
    whatsappWaMe: "https://wa.me/6282299935062",
    adminCredentials: {
        username: "ulla",
        password: "newanakc2026"
    }
};

const INITIAL_PRODUCTS = [
    {
        id: 1,
        name: "Noken Anggrek Asli Puncak Jaya",
        price: 450000,
        category: "Kerajinan Noken",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Noken anyaman tangan pengrajin Puncak Jaya berbahan serat anggrek hutan yang kuat, lentur, dan bernilai budaya tinggi."
    },
    {
        id: 2,
        name: "Kopi Arabika Mulia Puncak Jaya (250g)",
        price: 95000,
        category: "Kopi & Hasil Bumi",
        image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Kopi dataran tinggi Mulia dengan karakter aroma khas pegunungan tengah dan cita rasa nikmat."
    },
    {
        id: 3,
        name: "Noken Rajut Kulit Kayu Motif Adat",
        price: 280000,
        category: "Kerajinan Noken",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Tas rajutan tradisional dari serat kulit kayu pilihan dengan perpaduan warna khas Papua."
    },
    {
        id: 4,
        name: "Madu Hutan Pegunungan Tengah (500ml)",
        price: 165000,
        category: "Kopi & Hasil Bumi",
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Madu hutan murni hasil panen alami dari kawasan pegunungan Puncak Jaya."
    },
    {
        id: 5,
        name: "Buah Merah & Hasil Bumi Pilihan",
        price: 125000,
        category: "Kopi & Hasil Bumi",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Hasil bumi khas pegunungan Papua yang dikemas higienis untuk kebutuhan keluarga."
    },
    {
        id: 6,
        name: "Mahkota & Gelang Anyaman Budaya",
        price: 190000,
        category: "Aksesoris Budaya",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",
        shopeeUrl: "https://shopee.co.id",
        desc: "Aksesoris anyaman budaya khas daerah untuk pelengkap busana adat maupun koleksi."
    }
];

const INITIAL_GALLERY = [
    {
        id: 101,
        title: "Anyaman Noken Serat Alami",
        folder: "Noken & Kerajinan",
        url: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 102,
        title: "Kopi Dataran Tinggi Mulia",
        folder: "Kopi & Hasil Bumi",
        url: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 103,
        title: "Puncak Pegunungan Puncak Jaya",
        folder: "Alam & Budaya Mulia",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 104,
        title: "Madu Hutan Asli Pegunungan",
        folder: "Kopi & Hasil Bumi",
        url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 105,
        title: "Rajutan Noken Motif Tradisional",
        folder: "Noken & Kerajinan",
        url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 106,
        title: "Panorama Lembah & Pegunungan",
        folder: "Alam & Budaya Mulia",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80"
    }
];

const INITIAL_SOCIALS = {
    shopee: "https://shopee.co.id",
    instagram: "https://instagram.com/newanakc_official",
    tiktok: "https://tiktok.com/@newanakc_official",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    whatsapp: "https://wa.me/6282299935062"
};

// State Aplikasi
let state = {
    products: JSON.parse(localStorage.getItem("pj_ls_products_v1")) || INITIAL_PRODUCTS,
    gallery: JSON.parse(localStorage.getItem("pj_ls_gallery_v1")) || INITIAL_GALLERY,
    socials: JSON.parse(localStorage.getItem("pj_ls_socials_v1")) || INITIAL_SOCIALS,
    orders: JSON.parse(localStorage.getItem("pj_ls_orders_v1")) || [],
    cart: [],
    selectedFolder: "Semua Folder",
    currentUser: JSON.parse(localStorage.getItem("pj_ls_user_v1")) || null,
    supaUrl: localStorage.getItem("pj_ls_supa_url_v1") || "https://khytodsakbtdlpsulxbg.supabase.co",
    supaKey: localStorage.getItem("pj_ls_supa_key_v1") || "sb_publishable_aQwPhyrCZdPeepQlSb6iDg_Lb3AehTB",
    founderPhoto: localStorage.getItem("pj_ls_founder_photo_v1") || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    adminUploadedProductImage: ""
};

let supabaseClient = null;

// =====================================================
// UTILITAS FORMAT & NOTIFIKASI
// =====================================================
function formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function showToast(message, type = "success") {
    const container = document.getElementById("app-toast-container");
    const toast = document.createElement("div");
    const bgClass =
        type === "error"
            ? "bg-rose-900 text-rose-100 border border-rose-500/40"
            : type === "warn"
                ? "bg-amber-950 text-amber-100 border border-amber-400/40"
                : "bg-highland-950 text-emerald-50 border border-emerald-500/40";
    const iconClass =
        type === "error"
            ? "fa-circle-xmark text-rose-400"
            : type === "warn"
                ? "fa-triangle-exclamation text-amber-400"
                : "fa-circle-check text-emerald-400";

    toast.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2.5 modal-reveal ${bgClass}`;
    toast.innerHTML = `<i class="fa-solid ${iconClass} text-sm shrink-0"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.25s ease";
        setTimeout(() => toast.remove(), 250);
    }, 2600);
}

function copyTextToClipboard(text, successMsg = "Berhasil disalin ke clipboard!") {
    const helper = document.createElement("textarea");
    helper.value = text;
    document.body.appendChild(helper);
    helper.select();
    try {
        document.execCommand("copy");
        showToast(successMsg);
    } catch (err) {
        showToast("Gagal menyalin teks", "error");
    }
    document.body.removeChild(helper);
}

// =====================================================
// KONEKSI & SINKRONISASI SUPABASE
// =====================================================
function initSupabaseClient() {
    const badge = document.getElementById("supa-connection-badge");
    if (state.supaUrl && state.supaKey && window.supabase) {
        try {
            supabaseClient = window.supabase.createClient(state.supaUrl, state.supaKey);
            if (badge) {
                badge.textContent = "Supabase Terhubung";
                badge.className = "px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30";
            }
            return true;
        } catch (err) {
            console.error("Supabase init error:", err);
        }
    }
    supabaseClient = null;
    if (badge) {
        badge.textContent = "Mode Lokal (Belum Terhubung)";
        badge.className = "px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300";
    }
    return false;
}

function saveSupabaseConnection() {
    const url = document.getElementById("supa-project-url").value.trim();
    const key = document.getElementById("supa-anon-key").value.trim();
    if (!url || !key) {
        showToast("Isi Supabase Project URL dan Anon Key terlebih dahulu", "warn");
        return;
    }
    state.supaUrl = url;
    state.supaKey = key;
    localStorage.setItem("pj_ls_supa_url_v1", url);
    localStorage.setItem("pj_ls_supa_key_v1", key);

    if (initSupabaseClient()) {
        showToast("Koneksi Supabase tersimpan dan aktif!");
        syncOrdersFromSupabase(true);
    } else {
        showToast("Gagal membuat klien Supabase. Periksa URL & Anon Key", "error");
    }
}

function copySupabaseSqlSchema() {
    const sql = document.getElementById("supabase-sql-schema").textContent;
    copyTextToClipboard(sql, "Skema SQL tabel pelanggan_puncak_jaya berhasil disalin!");
}

async function syncOrdersFromSupabase(notify = false) {
    if (!supabaseClient) {
        if (notify) showToast("Hubungkan Supabase terlebih dahulu di Dashboard Admin", "warn");
        return;
    }

    try {
        const { data, error } = await supabaseClient
            .from("pelanggan_puncak_jaya")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            if (notify) showToast("Gagal tarik data Supabase: " + error.message, "error");
            return;
        }

        if (Array.isArray(data) && data.length > 0) {
            const cloudMapped = data.map((row) => ({
                id: row.id,
                nama: row.nama,
                kontak: row.kontak,
                produk: row.produk || "-",
                catatan: row.catatan || "-",
                status: row.status || "Menunggu Verifikasi",
                waktu: row.created_at
                    ? new Date(row.created_at).toLocaleString("id-ID")
                    : new Date().toLocaleString("id-ID")
            }));

            // Gabungkan data cloud dengan data lokal yang belum masuk ke cloud
            const cloudIds = new Set(cloudMapped.map((item) => String(item.id)));
            const localOnly = state.orders.filter((item) => !cloudIds.has(String(item.id)));
            state.orders = [...cloudMapped, ...localOnly];
            localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));
            renderAdminOrders();
            if (notify) showToast(`Berhasil menarik ${cloudMapped.length} data pesanan dari Supabase!`);
        } else if (notify) {
            showToast("Belum ada pesanan di tabel pelanggan_puncak_jaya", "warn");
        }
    } catch (err) {
        console.error(err);
        if (notify) showToast("Terjadi kesalahan saat menyinkronkan Supabase", "error");
    }
}

// =====================================================
// TAUTAN MEDIA SOSIAL & SHOPEE
// =====================================================
function renderSocials() {
    const s = state.socials;
    document.getElementById("hero-shopee-btn").href = s.shopee;
    document.getElementById("form-shopee-link").href = s.shopee;
    document.getElementById("modal-shopee-link").href = s.shopee;

    document.getElementById("cfg-link-shopee").value = s.shopee;
    document.getElementById("cfg-link-ig").value = s.instagram;
    document.getElementById("cfg-link-tiktok").value = s.tiktok;
    document.getElementById("cfg-link-fb").value = s.facebook;
    document.getElementById("cfg-link-yt").value = s.youtube;

    document.getElementById("hero-social-links").innerHTML = `
        <a href="${s.instagram}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-pink-600 text-[11px] font-semibold transition">
          <i class="fa-brands fa-instagram mr-1"></i>Instagram
        </a>
        <a href="${s.tiktok}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-slate-900 text-[11px] font-semibold transition">
          <i class="fa-brands fa-tiktok mr-1"></i>TikTok
        </a>
        <a href="${s.facebook}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-blue-600 text-[11px] font-semibold transition">
          <i class="fa-brands fa-facebook mr-1"></i>Facebook
        </a>
        <a href="${s.youtube}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-red-600 text-[11px] font-semibold transition">
          <i class="fa-brands fa-youtube mr-1"></i>YouTube
        </a>
        <a href="${s.shopee}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-[11px] font-bold transition">
          <i class="fa-solid fa-bag-shopping mr-1"></i>Shopee
        </a>
      `;

    const kanal = [
        { name: "Shopee", sub: "Toko Resmi", icon: "fa-solid fa-bag-shopping", bg: "bg-orange-600", url: s.shopee },
        { name: "Instagram", sub: "@newanakc_official", icon: "fa-brands fa-instagram", bg: "bg-pink-600", url: s.instagram },
        { name: "TikTok", sub: "@newanakc_official", icon: "fa-brands fa-tiktok", bg: "bg-slate-800", url: s.tiktok },
        { name: "Facebook", sub: "Newanakc Official", icon: "fa-brands fa-facebook-f", bg: "bg-blue-600", url: s.facebook },
        { name: "YouTube", sub: "Newanakc Official", icon: "fa-brands fa-youtube", bg: "bg-red-600", url: s.youtube },
        { name: "WhatsApp", sub: "082299935062", icon: "fa-brands fa-whatsapp", bg: "bg-emerald-600", url: STORE_PROFILE.whatsappWaMe }
    ];

    document.getElementById("social-grid-cards").innerHTML = kanal.map((item) => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition">
          <div class="w-8 h-8 rounded-xl ${item.bg} text-white flex items-center justify-center text-xs shrink-0">
            <i class="${item.icon}"></i>
          </div>
          <div class="min-w-0">
            <p class="text-xs font-bold text-white truncate">${item.name}</p>
            <p class="text-[10px] text-emerald-200 truncate">${item.sub}</p>
          </div>
        </a>
      `).join("");
}

function adminSaveSocials(e) {
    e.preventDefault();
    state.socials.shopee = document.getElementById("cfg-link-shopee").value.trim() || INITIAL_SOCIALS.shopee;
    state.socials.instagram = document.getElementById("cfg-link-ig").value.trim() || INITIAL_SOCIALS.instagram;
    state.socials.tiktok = document.getElementById("cfg-link-tiktok").value.trim() || INITIAL_SOCIALS.tiktok;
    state.socials.facebook = document.getElementById("cfg-link-fb").value.trim() || INITIAL_SOCIALS.facebook;
    state.socials.youtube = document.getElementById("cfg-link-yt").value.trim() || INITIAL_SOCIALS.youtube;
    localStorage.setItem("pj_ls_socials_v1", JSON.stringify(state.socials));
    renderSocials();
    renderProducts();
    showToast("Tautan Shopee & Media Sosial berhasil diperbarui!");
}

// =====================================================
// KATALOG PRODUK & KERANJANG BELANJA
// =====================================================
function renderProducts() {
    const search = document.getElementById("product-search-input").value.trim().toLowerCase();
    const category = document.getElementById("product-category-select").value;
    const grid = document.getElementById("product-grid");
    const summary = document.getElementById("product-summary-text");

    const filtered = state.products.filter((prod) => {
        const matchCat = category === "Semua" || prod.category === category;
        const matchText =
            prod.name.toLowerCase().includes(search) ||
            prod.desc.toLowerCase().includes(search) ||
            prod.category.toLowerCase().includes(search);
        return matchCat && matchText;
    });

    summary.textContent = `Menampilkan ${filtered.length} dari ${state.products.length} produk lokal Puncak Jaya.`;

    if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs sm:text-sm text-slate-500">
            Produk tidak ditemukan. Coba kata kunci atau kategori lain.
          </div>
        `;
        updateAdminStats();
        return;
    }

    const isAdmin = state.currentUser?.role === "admin";
    grid.innerHTML = filtered.map((prod) => {
        const waMsg = `Halo Admin Ulla (Newanakc Official), saya ingin memesan *${prod.name}* (${formatRupiah(prod.price)}).`;
        const waUrl = `${STORE_PROFILE.whatsappWaMe}?text=${encodeURIComponent(waMsg)}`;
        const shopeeUrl = prod.shopeeUrl || state.socials.shopee;

        return `
          <article class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-2xs card-lift flex flex-col justify-between">
            <div>
              <div class="relative h-48 sm:h-52 bg-slate-100 overflow-hidden">
                <img
                  src="${prod.image}"
                  onerror="this.src='https://placehold.co/600x450/064e3b/fbbf24?text=Produk+Puncak+Jaya'"
                  alt="${prod.name}"
                  class="w-full h-full object-cover"
                />
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-highland-950/85 text-amber-300 text-[10px] font-bold">
                  ${prod.category}
                </span>
                ${isAdmin
                ? `<button type="button" onclick="deleteProduct(${prod.id})" class="absolute top-3 right-3 w-8 h-8 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs flex items-center justify-center shadow" title="Hapus Produk">
                        <i class="fa-solid fa-trash"></i>
                      </button>`
                : ""
            }
              </div>

              <div class="p-4 sm:p-5">
                <h3 class="font-extrabold text-sm sm:text-base text-slate-900 leading-snug">${prod.name}</h3>
                <p class="text-highland-800 font-black text-base sm:text-lg mt-1">${formatRupiah(prod.price)}</p>
                <p class="text-xs text-slate-600 leading-relaxed mt-2">${prod.desc}</p>
              </div>
            </div>

            <div class="p-4 sm:p-5 pt-0 space-y-2">
              <div class="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onclick="addToCart(${prod.id})"
                  class="py-2.5 px-3 rounded-xl bg-highland-800 hover:bg-highland-700 text-white font-bold text-xs transition inline-flex items-center justify-center gap-1.5"
                >
                  <i class="fa-solid fa-cart-plus"></i>
                  <span>+ Keranjang</span>
                </button>
                <a
                  href="${shopeeUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="py-2.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs transition inline-flex items-center justify-center gap-1.5"
                >
                  <i class="fa-solid fa-bag-shopping"></i>
                  <span>Shopee</span>
                </a>
              </div>
              <a
                href="${waUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition inline-flex items-center justify-center gap-1.5"
              >
                <i class="fa-brands fa-whatsapp text-sm text-emerald-600"></i>
                <span>Pesan via WhatsApp 082299935062</span>
              </a>
            </div>
          </article>
        `;
    }).join("");

    updateAdminStats();
}

function addToCart(productId) {
    const prod = state.products.find((p) => p.id === productId);
    if (!prod) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ ...prod, qty: 1 });
    }
    updateCartBadge();
    showToast(`"${prod.name}" masuk ke keranjang!`);
}

function updateCartBadge() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count-badge").textContent = count;
}

function openCartModal() {
    const listEl = document.getElementById("cart-items-list");
    const totalEl = document.getElementById("cart-total-display");

    if (state.cart.length === 0) {
        listEl.innerHTML = `<p class="text-xs sm:text-sm text-slate-500 text-center py-8">Keranjang belanja masih kosong.</p>`;
        totalEl.textContent = "Rp 0";
    } else {
        let total = 0;
        listEl.innerHTML = state.cart.map((item, idx) => {
            total += item.price * item.qty;
            return `
            <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div class="min-w-0">
                <p class="font-bold text-xs sm:text-sm text-slate-900 truncate">${item.name}</p>
                <p class="text-xs text-highland-700 font-semibold">${formatRupiah(item.price)} x ${item.qty}</p>
              </div>
              <button type="button" onclick="removeFromCart(${idx})" class="text-rose-600 hover:text-rose-800 text-xs font-bold shrink-0">
                Hapus
              </button>
            </div>
          `;
        }).join("");
        totalEl.textContent = formatRupiah(total);
    }

    document.getElementById("cart-modal").classList.remove("hidden");
}

function closeCartModal() {
    document.getElementById("cart-modal").classList.add("hidden");
}

function removeFromCart(idx) {
    state.cart.splice(idx, 1);
    updateCartBadge();
    openCartModal();
}

function transferCartToOrderForm() {
    if (state.cart.length === 0) {
        showToast("Keranjang masih kosong", "warn");
        return;
    }
    const summaryText = state.cart.map((i) => `${i.name} (${i.qty}x)`).join(", ");
    const totalAmount = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    document.getElementById("order-product-list").value = `${summaryText} — Total ${formatRupiah(totalAmount)}`;
    closeCartModal();
    document.getElementById("pesan-order").scrollIntoView({ behavior: "smooth" });
    showToast("Item keranjang dipindahkan ke form pesanan!");
}

function orderCartViaWhatsApp() {
    if (state.cart.length === 0) {
        window.open(STORE_PROFILE.whatsappWaMe, "_blank", "noopener,noreferrer");
        return;
    }
    const lines = state.cart.map((i) => `- ${i.name} (${i.qty}x): ${formatRupiah(i.price * i.qty)}`).join("\n");
    const total = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const msg = `Halo Admin Ulla (Newanakc Official), saya ingin memesan:\n${lines}\nTotal: *${formatRupiah(total)}*`;
    window.open(`${STORE_PROFILE.whatsappWaMe}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// =====================================================
// FOLDER ISI FOTO
// =====================================================
function selectPhotoFolder(folderName) {
    state.selectedFolder = folderName;
    document.querySelectorAll(".folder-tab-btn").forEach((btn) => {
        const isSelected = btn.textContent.trim().includes(folderName);
        btn.className = isSelected
            ? "folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-highland-800 text-white whitespace-nowrap transition"
            : "folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap transition";
    });
    renderPhotoFolder();
}

function renderPhotoFolder() {
    const grid = document.getElementById("photo-folder-grid");
    const list =
        state.selectedFolder === "Semua Folder"
            ? state.gallery
            : state.gallery.filter((item) => item.folder === state.selectedFolder);

    if (list.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-xs text-slate-500">Belum ada foto di folder ini.</div>`;
        return;
    }

    grid.innerHTML = list.map((photo) => `
        <div class="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-square border border-slate-200 shadow-2xs">
          <img
            src="${photo.url}"
            onerror="this.src='https://placehold.co/400x400/064e3b/fbbf24?text=Foto+Galeri'"
            alt="${photo.title}"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-3 text-white">
            <span class="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
              <i class="fa-solid fa-folder-open mr-1"></i>${photo.folder}
            </span>
            <p class="text-xs font-bold leading-snug line-clamp-2">${photo.title}</p>
          </div>
        </div>
      `).join("");
}

// =====================================================
// PESANAN PELANGGAN & VERIFIKASI ADMIN
// =====================================================
async function submitCustomerOrder(e) {
    e.preventDefault();
    const nama = document.getElementById("order-customer-name").value.trim();
    const kontak = document.getElementById("order-customer-contact").value.trim();
    const produk = document.getElementById("order-product-list").value.trim();
    const catatan = document.getElementById("order-notes").value.trim();

    const orderRecord = {
        id: Date.now(),
        nama,
        kontak,
        produk,
        catatan,
        status: "Menunggu Verifikasi",
        waktu: new Date().toLocaleString("id-ID")
    };

    state.orders.unshift(orderRecord);
    localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));
    renderAdminOrders();

    if (supabaseClient) {
        const { data, error } = await supabaseClient
            .from("pelanggan_puncak_jaya")
            .insert([{ nama, kontak, produk, catatan, status: orderRecord.status }])
            .select();

        if (error) {
            showToast("Tersimpan lokal, gagal kirim ke Supabase: " + error.message, "warn");
        } else {
            if (Array.isArray(data) && data[0]?.id) {
                state.orders[0].id = data[0].id;
                localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));
                renderAdminOrders();
            }
            showToast("Pesan & pesanan berhasil dikirim ke Supabase! Menunggu verifikasi Admin Ulla.");
        }
    } else {
        showToast("Pesan & pesanan terkirim! Admin Ulla dapat melihat dan memverifikasinya.");
    }

    e.target.reset();
}

async function verifyOrderByAdmin(orderId) {
    state.orders = state.orders.map((o) =>
        String(o.id) === String(orderId) ? { ...o, status: "Terverifikasi Admin Ulla" } : o
    );
    localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));

    if (supabaseClient) {
        const { error } = await supabaseClient
            .from("pelanggan_puncak_jaya")
            .update({ status: "Terverifikasi Admin Ulla" })
            .eq("id", orderId);
        if (error) {
            showToast("Status lokal diperbarui, gagal update Supabase: " + error.message, "warn");
        }
    }

    renderAdminOrders();
    showToast("Pesanan telah diverifikasi oleh Admin Ulla!");
}

async function changeOrderStatusByAdmin(orderId, newStatus) {
    state.orders = state.orders.map((o) =>
        String(o.id) === String(orderId) ? { ...o, status: newStatus } : o
    );
    localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));

    if (supabaseClient) {
        await supabaseClient
            .from("pelanggan_puncak_jaya")
            .update({ status: newStatus })
            .eq("id", orderId);
    }

    updateAdminStats();
    showToast(`Status pesanan diubah menjadi "${newStatus}"`);
}

async function deleteOrderByAdmin(orderId) {
    state.orders = state.orders.filter((o) => String(o.id) !== String(orderId));
    localStorage.setItem("pj_ls_orders_v1", JSON.stringify(state.orders));

    if (supabaseClient) {
        await supabaseClient.from("pelanggan_puncak_jaya").delete().eq("id", orderId);
    }

    renderAdminOrders();
    showToast("Data pesanan dihapus", "warn");
}

function renderAdminOrders() {
    const tbody = document.getElementById("admin-orders-tbody");
    if (!tbody) return;

    if (state.orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400 text-xs">Belum ada pesan atau pesanan pelanggan masuk.</td></tr>`;
        updateAdminStats();
        return;
    }

    tbody.innerHTML = state.orders.map((ord) => {
        const verified = ord.status.includes("Terverifikasi") || ord.status === "Selesai";
        return `
          <tr>
            <td class="py-3 px-3 font-bold text-white">${ord.nama}</td>
            <td class="py-3 px-3 text-emerald-300">${ord.kontak}</td>
            <td class="py-3 px-3 text-amber-300 font-semibold">${ord.produk}</td>
            <td class="py-3 px-3 text-slate-300">${ord.catatan}</td>
            <td class="py-3 px-3 space-y-1">
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${verified ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
            }">
                ${ord.status}
              </span>
              <select
                onchange="changeOrderStatusByAdmin('${ord.id}', this.value)"
                class="block w-full px-2 py-1 rounded-lg bg-slate-900 border border-white/15 text-[11px] text-slate-200"
              >
                <option value="Menunggu Verifikasi" ${ord.status === "Menunggu Verifikasi" ? "selected" : ""}>Menunggu Verifikasi</option>
                <option value="Terverifikasi Admin Ulla" ${ord.status === "Terverifikasi Admin Ulla" ? "selected" : ""}>Terverifikasi Admin Ulla</option>
                <option value="Diproses / Shopee" ${ord.status === "Diproses / Shopee" ? "selected" : ""}>Diproses / Shopee</option>
                <option value="Selesai" ${ord.status === "Selesai" ? "selected" : ""}>Selesai</option>
              </select>
            </td>
            <td class="py-3 px-3 text-slate-400 text-[11px]">${ord.waktu}</td>
            <td class="py-3 px-3 space-y-1.5">
              <button
                type="button"
                onclick="verifyOrderByAdmin('${ord.id}')"
                class="w-full px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition"
              >
                <i class="fa-solid fa-check mr-1"></i>Verifikasi
              </button>
              <button
                type="button"
                onclick="deleteOrderByAdmin('${ord.id}')"
                class="w-full px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] transition"
              >
                Hapus
              </button>
            </td>
          </tr>
        `;
    }).join("");

    updateAdminStats();
}

function updateAdminStats() {
    document.getElementById("adm-stat-total").textContent = state.orders.length;
    document.getElementById("adm-stat-pending").textContent = state.orders.filter(
        (o) => o.status === "Menunggu Verifikasi"
    ).length;
    document.getElementById("adm-stat-verified").textContent = state.orders.filter(
        (o) => o.status.includes("Terverifikasi") || o.status === "Selesai"
    ).length;
    document.getElementById("adm-stat-products").textContent = state.products.length;
}

// =====================================================
// AKSI ADMIN: TAMBAH PRODUK, UNGGAH FOTO & HAPUS PRODUK
// =====================================================
function previewAdminProductFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        state.adminUploadedProductImage = ev.target.result;
        showToast("Gambar produk siap diunggah!");
    };
    reader.readAsDataURL(file);
}

function adminAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById("adm-prod-name").value.trim();
    const price = Number(document.getElementById("adm-prod-price").value);
    const category = document.getElementById("adm-prod-cat").value;
    const urlVal = document.getElementById("adm-prod-url").value.trim();
    const shopeeUrl = document.getElementById("adm-prod-shopee").value.trim() || state.socials.shopee;
    const desc = document.getElementById("adm-prod-desc").value.trim();

    const finalImage =
        state.adminUploadedProductImage ||
        urlVal ||
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80";

    state.products.unshift({
        id: Date.now(),
        name,
        price,
        category,
        image: finalImage,
        shopeeUrl,
        desc
    });

    localStorage.setItem("pj_ls_products_v1", JSON.stringify(state.products));
    state.adminUploadedProductImage = "";
    e.target.reset();
    renderProducts();
    showToast("Produk baru berhasil ditambahkan ke katalog!");
}

function deleteProduct(productId) {
    state.products = state.products.filter((p) => p.id !== productId);
    localStorage.setItem("pj_ls_products_v1", JSON.stringify(state.products));
    renderProducts();
    showToast("Produk dihapus dari katalog", "warn");
}

function adminAddGalleryPhoto(e) {
    e.preventDefault();
    const title = document.getElementById("adm-gal-title").value.trim();
    const folder = document.getElementById("adm-gal-folder").value;
    const fileInput = document.getElementById("adm-gal-file");
    const urlInput = document.getElementById("adm-gal-url").value.trim();

    const commitPhoto = (imgUrl) => {
        state.gallery.unshift({
            id: Date.now(),
            title,
            folder,
            url: imgUrl
        });
        localStorage.setItem("pj_ls_gallery_v1", JSON.stringify(state.gallery));
        selectPhotoFolder(folder);
        e.target.reset();
        showToast(`Foto ditambahkan ke folder "${folder}"!`);
    };

    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => commitPhoto(ev.target.result);
        reader.readAsDataURL(fileInput.files[0]);
    } else if (urlInput) {
        commitPhoto(urlInput);
    } else {
        showToast("Pilih file foto atau isi URL foto terlebih dahulu", "warn");
    }
}

// =====================================================
// LOGIN PELANGGAN & LOGIN ADMIN ULLA
// =====================================================
function openAuthModal() {
    document.getElementById("auth-modal").classList.remove("hidden");
}

function closeAuthModal() {
    document.getElementById("auth-modal").classList.add("hidden");
}

function switchAuthTab(tab) {
    const isCust = tab === "customer";
    document.getElementById("customer-login-form").classList.toggle("hidden", !isCust);
    document.getElementById("admin-login-form").classList.toggle("hidden", isCust);

    document.getElementById("auth-tab-customer").className = isCust
        ? "py-2 rounded-lg text-xs font-bold bg-highland-800 text-white transition"
        : "py-2 rounded-lg text-xs font-bold text-slate-600 transition";
    document.getElementById("auth-tab-admin").className = !isCust
        ? "py-2 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 transition"
        : "py-2 rounded-lg text-xs font-bold text-slate-600 transition";
}

async function handleCustomerLogin(e) {
    e.preventDefault();
    const nama = document.getElementById("cust-login-name").value.trim();
    const phone = document.getElementById("cust-login-phone").value.trim();

    state.currentUser = { role: "customer", nama, phone };
    localStorage.setItem("pj_ls_user_v1", JSON.stringify(state.currentUser));

    document.getElementById("order-customer-name").value = nama;
    document.getElementById("order-customer-contact").value = phone;

    if (supabaseClient) {
        await supabaseClient.from("pelanggan_puncak_jaya").insert([{
            nama,
            kontak: phone,
            produk: "Login Pelanggan",
            catatan: "Pelanggan masuk ke website Puncak Jaya Local Store",
            status: "Info Login"
        }]);
    }

    updateAuthUI();
    closeAuthModal();
    showToast(`Selamat datang, ${nama}!`);
}

function handleAdminLogin(e) {
    e.preventDefault();
    const user = document.getElementById("adm-login-username").value.trim().toLowerCase();
    const pass = document.getElementById("adm-login-password").value.trim();

    if (
        user === STORE_PROFILE.adminCredentials.username &&
        pass === STORE_PROFILE.adminCredentials.password
    ) {
        state.currentUser = { role: "admin", nama: "Admin Ulla" };
        localStorage.setItem("pj_ls_user_v1", JSON.stringify(state.currentUser));
        updateAuthUI();
        renderProducts();
        renderAdminOrders();
        closeAuthModal();
        showToast("Login Admin Ulla berhasil!");
        document.getElementById("admin-dashboard-section").scrollIntoView({ behavior: "smooth" });
    } else {
        showToast("Username atau password Admin Ulla salah", "error");
    }
}

function logoutUser() {
    state.currentUser = null;
    localStorage.removeItem("pj_ls_user_v1");
    updateAuthUI();
    renderProducts();
    showToast("Anda telah keluar dari sesi akun");
}

function updateAuthUI() {
    const navLabel = document.getElementById("nav-auth-label");
    const dashSection = document.getElementById("admin-dashboard-section");

    if (!state.currentUser) {
        navLabel.textContent = "Login / Admin";
        dashSection.classList.add("hidden");
    } else if (state.currentUser.role === "admin") {
        navLabel.textContent = "Admin Ulla";
        dashSection.classList.remove("hidden");
    } else {
        navLabel.textContent = state.currentUser.nama.split(" ")[0];
        dashSection.classList.add("hidden");
    }
}

function previewFounderPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById("adm-founder-preview").src = e.target.result;
        document.getElementById("adm-founder-url").value = "";
    };
    reader.readAsDataURL(file);
}

function previewFounderUrl(url) {
    if (!url) return;
    document.getElementById("adm-founder-preview").src = url;
    document.getElementById("adm-founder-file").value = "";
}

function saveFounderPhoto(event) {
    event.preventDefault();
    const file = document.getElementById("adm-founder-file").files[0];
    const url = document.getElementById("adm-founder-url").value.trim();

    if (!file && !url) {
        showToast("Pilih file foto atau isi URL foto terlebih dahulu", "warn");
        return;
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            saveFounderPhotoValue(e.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        saveFounderPhotoValue(url);
    }
}

function saveFounderPhotoValue(imageValue) {
    state.founderPhoto = imageValue;
    localStorage.setItem("pj_ls_founder_photo_v1", imageValue);
    document.getElementById("founder-photo-img").src = imageValue;
    document.getElementById("adm-founder-preview").src = imageValue;
    showToast("Foto pendiri berhasil diperbarui!");
}

// =====================================================
// INISIALISASI SAAT HALAMAN DIMUAT
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("supa-project-url").value = state.supaUrl;
    document.getElementById("supa-anon-key").value = state.supaKey;

    if (state.currentUser?.role === "customer") {
        document.getElementById("order-customer-name").value = state.currentUser.nama || "";
        document.getElementById("order-customer-contact").value = state.currentUser.phone || "";
    }

    initSupabaseClient();
    renderSocials();
    renderProducts();
    renderPhotoFolder();
    renderAdminOrders();
    updateCartBadge();
    updateAuthUI();
    document.getElementById("founder-photo-img").src = state.founderPhoto;
    document.getElementById("adm-founder-preview").src = state.founderPhoto;
    if (supabaseClient) {
        syncOrdersFromSupabase(false);
    }
});
