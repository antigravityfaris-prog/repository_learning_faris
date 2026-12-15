// ============================================================
// KONFIGURASI & DATA DUMMY AWAL (TAHAP FOUNDATION & REDESIGN)
// ============================================================

// TODO: INTEGRASI SUPABASE — Ganti dengan kredensial proyek Supabase milikmu
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

const PLACEHOLDER_IMAGE = 'https://placehold.co/600x400';
const STORAGE_KEY_PORTFOLIOS = 'tereath_dummy_portfolios_v1';
const STORAGE_KEY_ADMIN_SESSION = 'tereath_dummy_admin_session_v1';

// Kredensial dummy untuk uji coba login lokal sebelum integrasi Supabase Auth
const DUMMY_ADMIN_CREDENTIALS = {
  email: 'admin@tereath.local',
  password: 'password123'
};

// Data dummy awal bertema galeri projek worldbuilding ("Tereath Project")
const DUMMY_PORTFOLIOS = [
  {
    id: 'dummy-1',
    title: 'Kapal Penjelajah Berat Kelas "Severny-IV"',
    category: 'Desain Mesin Tempur',
    summary: 'Konsep kapal penjelajah lapis baja era transisi Perang Dunia I menuju era Perang Dingin dalam semesta Tereath Project.',
    content:
      'Kelas Severny-IV dirancang sebagai tulang punggung armada laut utara pada Tereath Project.\n\n' +
      'Terinspirasi dari arsitektur kapal penjelajah klasik awal abad ke-20 dengan sentuhan doktrin perang laut modern awal, kapal ini mengombinasikan meriam utama kaliber berat di haluan dengan sistem radar pemindaian jarak jauh eksperimental di menara komando.',
    image_url: 'https://placehold.co/600x400?text=Severny-IV+Cruiser',
    created_at: '2026-12-10T08:00:00Z'
  },
  {
    id: 'dummy-2',
    title: 'Kronik Tereath: Doktrin Armada Besi Laut Utara',
    category: 'Lore & Sejarah Fiksi',
    summary: 'Catatan sejarah fiksi tentang pergeseran strategi maritim dan blokade es selama konflik blok timur-barat Tereath.',
    content:
      'Dalam arsip Tereath Project, konflik Laut Utara memaksa setiap negara maritim merancang doktrin pertahanan baru.\n\n' +
      'Dokumen ini merangkum catatan logistik, jalur suplai kapal pemecah es, serta puisi singkat yang ditulis oleh para perwira pengawas menara suar saat musim dingin panjang berlangsung.',
    image_url: 'https://placehold.co/600x400?text=Doktrin+Armada+Besi',
    created_at: '2026-12-12T10:30:00Z'
  },
  {
    id: 'dummy-3',
    title: 'Sketsa Prototipe Kendaraan Amfibi "Krab-02"',
    category: 'Sketsa & Konsep',
    summary: 'Studi sketsa objek fiksi untuk kendaraan pendarat amfibi beroda rantai di medan pesisir bersalju.',
    content:
      'Krab-02 adalah proyek desain mesin tempur fiksi ringan untuk operasi pendaratan amfibi.\n\n' +
      'Fokus rancangan berada pada proporsi lambung kedap air, tata letak pelat baja miring yang fungsional, serta detail mekanis suspensi rantai yang digambar secara manual sebagai bagian dari pengembangan produk visual Tereath Project.',
    image_url: '',
    created_at: '2026-12-14T14:15:00Z'
  }
];

let cachedPublicItems = [];

// ============================================================
// INISIALISASI CLIENT SUPABASE (OPSIONAL SAAT SUDAH KONFIGURASI)
// ============================================================

function getSupabaseClient() {
  const isConfigured =
    SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co' &&
    SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY' &&
    typeof window.supabase !== 'undefined';

  if (!isConfigured) {
    return null;
  }

  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// ============================================================
// UTILITAS AMAN (GAMBAR, FORMAT ANGKA, & PENYIMPANAN LOKAL DUMMY)
// ============================================================

function formatIndex(num) {
  return String(num).padStart(2, '0');
}

function getSafeImageUrl(url) {
  if (typeof url !== 'string') {
    return PLACEHOLDER_IMAGE;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return PLACEHOLDER_IMAGE;
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return PLACEHOLDER_IMAGE;
}

function attachImageFallback(imgElement, rawUrl) {
  imgElement.src = getSafeImageUrl(rawUrl);
  imgElement.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMAGE;
  };
}

function loadDummyPortfolios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PORTFOLIOS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_PORTFOLIOS, JSON.stringify(DUMMY_PORTFOLIOS));
      return [...DUMMY_PORTFOLIOS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DUMMY_PORTFOLIOS];
  } catch (error) {
    return [...DUMMY_PORTFOLIOS];
  }
}

function saveDummyPortfolios(items) {
  try {
    localStorage.setItem(STORAGE_KEY_PORTFOLIOS, JSON.stringify(items));
  } catch (error) {
    // Abaikan jika penyimpanan lokal tidak tersedia
  }
}

// ============================================================
// FUNGSI ASYNC DATA & AUTH (SIAP INTEGRASI SUPABASE)
// ============================================================

async function fetchPortfolios() {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { data, error } = await supabaseClient
  //     .from('portfolios')
  //     .select('*')
  //     .order('created_at', { ascending: false });
  //   if (error) throw error;
  //   return data || [];
  // }

  const items = loadDummyPortfolios();
  return items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

async function createPortfolio(payload) {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { data, error } = await supabaseClient
  //     .from('portfolios')
  //     .insert([payload])
  //     .select()
  //     .single();
  //   if (error) throw error;
  //   return data;
  // }

  const items = loadDummyPortfolios();
  const newItem = {
    id: 'dummy-' + Date.now(),
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    content: payload.content,
    image_url: payload.image_url || '',
    created_at: new Date().toISOString()
  };
  items.unshift(newItem);
  saveDummyPortfolios(items);
  return newItem;
}

async function deletePortfolio(id) {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { error } = await supabaseClient
  //     .from('portfolios')
  //     .delete()
  //     .eq('id', id);
  //   if (error) throw error;
  //   return true;
  // }

  const items = loadDummyPortfolios();
  const filtered = items.filter((item) => item.id !== id);
  saveDummyPortfolios(filtered);
  return true;
}

async function getSessionUser() {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { data, error } = await supabaseClient.auth.getSession();
  //   if (error) throw error;
  //   return data.session ? data.session.user : null;
  // }

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_ADMIN_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

async function loginAdmin(email, password) {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { data, error } = await supabaseClient.auth.signInWithPassword({
  //     email,
  //     password
  //   });
  //   if (error) throw error;
  //   return data.user;
  // }

  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail === DUMMY_ADMIN_CREDENTIALS.email &&
    password === DUMMY_ADMIN_CREDENTIALS.password
  ) {
    const dummyUser = { email: normalizedEmail, role: 'authenticated' };
    try {
      sessionStorage.setItem(STORAGE_KEY_ADMIN_SESSION, JSON.stringify(dummyUser));
    } catch (error) {
      // Abaikan jika sessionStorage tidak tersedia
    }
    return dummyUser;
  }

  throw new Error('Email atau password salah. (Mode dummy: admin@tereath.local / password123)');
}

async function logoutAdmin() {
  // TODO: INTEGRASI SUPABASE
  // const supabaseClient = getSupabaseClient();
  // if (supabaseClient) {
  //   const { error } = await supabaseClient.auth.signOut();
  //   if (error) throw error;
  //   return true;
  // }

  try {
    sessionStorage.removeItem(STORAGE_KEY_ADMIN_SESSION);
  } catch (error) {
    // Abaikan jika sessionStorage tidak tersedia
  }
  return true;
}

// ============================================================
// LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================

function openDetailModal(item) {
  const modal = document.getElementById('detail-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');

  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalContent) {
    return;
  }

  attachImageFallback(modalImage, item.image_url);
  modalImage.alt = item.title || 'Gambar karya';
  modalCategory.textContent = item.category || 'Umum';
  modalTitle.textContent = item.title || 'Tanpa Judul';
  modalContent.textContent = item.content || item.summary || '';

  modal.classList.remove('hidden');
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function renderPublicGallery(items) {
  const grid = document.getElementById('portfolio-grid');
  const emptyState = document.getElementById('gallery-empty-state');

  if (!grid) {
    return;
  }

  grid.innerHTML = '';

  if (!items || items.length === 0) {
    if (emptyState) {
      emptyState.classList.remove('hidden');
    }
    return;
  }

  if (emptyState) {
    emptyState.classList.add('hidden');
  }

  items.forEach((item, index) => {
    // Struktur Split Card sesuai Design System (38% kiri, 62% kanan)
    const card = document.createElement('article');
    card.className = 'portfolio-card';
    card.tabIndex = 0;

    // Sisi Kiri Kartu
    const leftSide = document.createElement('div');
    leftSide.className = 'portfolio-card-left';

    const indexLabel = document.createElement('span');
    indexLabel.className = 'portfolio-card-index';
    indexLabel.textContent = formatIndex(index + 1);

    const metaWrap = document.createElement('div');
    metaWrap.className = 'portfolio-card-meta';

    const title = document.createElement('h3');
    title.className = 'portfolio-card-title';
    title.textContent = item.title || 'Tanpa Judul';

    const category = document.createElement('span');
    category.className = 'portfolio-card-category';
    category.textContent = item.category || 'Umum';

    metaWrap.appendChild(title);
    metaWrap.appendChild(category);

    const arrow = document.createElement('span');
    arrow.className = 'portfolio-card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '\u2192';

    leftSide.appendChild(indexLabel);
    leftSide.appendChild(metaWrap);
    leftSide.appendChild(arrow);

    // Sisi Kanan Kartu (Monokrom + Duotone Merah)
    const rightSide = document.createElement('div');
    rightSide.className = 'portfolio-card-right';

    const img = document.createElement('img');
    img.className = 'portfolio-thumb';
    img.alt = item.title || 'Gambar karya';
    attachImageFallback(img, item.image_url);

    const duotoneLayer = document.createElement('div');
    duotoneLayer.className = 'portfolio-duotone-layer';
    duotoneLayer.setAttribute('aria-hidden', 'true');

    const geoBlock = document.createElement('div');
    geoBlock.className = 'portfolio-geo-block';
    geoBlock.setAttribute('aria-hidden', 'true');

    rightSide.appendChild(img);
    rightSide.appendChild(duotoneLayer);
    rightSide.appendChild(geoBlock);

    card.appendChild(leftSide);
    card.appendChild(rightSide);

    card.addEventListener('click', () => openDetailModal(item));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDetailModal(item);
      }
    });

    grid.appendChild(card);
  });
}

function setupNavbarInteractions() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const searchToggle = document.getElementById('nav-search-toggle');
  const searchPanel = document.getElementById('search-bar-panel');
  const searchInput = document.getElementById('gallery-search-input');
  const searchClear = document.getElementById('gallery-search-clear');

  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      const isHidden = searchPanel.classList.toggle('hidden');
      searchToggle.setAttribute('aria-expanded', String(!isHidden));
      if (!isHidden && searchInput) {
        searchInput.focus();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      if (!query) {
        renderPublicGallery(cachedPublicItems);
        return;
      }
      const filtered = cachedPublicItems.filter((item) => {
        const text = [item.title, item.category, item.summary, item.content]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return text.includes(query);
      });
      renderPublicGallery(filtered);
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      renderPublicGallery(cachedPublicItems);
      searchInput.focus();
    });
  }
}

async function initPublicPage() {
  const portfolioGrid = document.getElementById('portfolio-grid');
  if (!portfolioGrid) {
    return;
  }

  setupNavbarInteractions();

  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalOverlay = document.getElementById('modal-overlay');

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeDetailModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeDetailModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDetailModal();
    }
  });

  try {
    cachedPublicItems = await fetchPortfolios();
    const statWorksCount = document.getElementById('stat-works-count');
    if (statWorksCount) {
      statWorksCount.textContent = formatIndex(cachedPublicItems.length);
    }
    renderPublicGallery(cachedPublicItems);
  } catch (error) {
    console.error('Gagal memuat galeri portofolio:', error);
  }
}

// ============================================================
// LOGIKA HALAMAN ADMIN CMS (admin.html)
// ============================================================

function renderAdminList(items) {
  const listContainer = document.getElementById('admin-content-list');
  const emptyState = document.getElementById('admin-empty-state');
  const totalWorksCounter = document.getElementById('admin-total-works');

  if (totalWorksCounter) {
    totalWorksCounter.textContent = formatIndex(items ? items.length : 0);
  }

  if (!listContainer) {
    return;
  }

  listContainer.innerHTML = '';

  if (!items || items.length === 0) {
    if (emptyState) {
      emptyState.classList.remove('hidden');
    }
    return;
  }

  if (emptyState) {
    emptyState.classList.add('hidden');
  }

  items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'admin-item';

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'admin-item-thumb-wrap';

    const thumb = document.createElement('img');
    thumb.className = 'admin-item-thumb';
    thumb.alt = item.title || 'Gambar karya';
    attachImageFallback(thumb, item.image_url);

    const duotoneLayer = document.createElement('div');
    duotoneLayer.className = 'portfolio-duotone-layer';
    duotoneLayer.setAttribute('aria-hidden', 'true');

    thumbWrap.appendChild(thumb);
    thumbWrap.appendChild(duotoneLayer);

    const info = document.createElement('div');
    info.className = 'admin-item-info';

    const topMeta = document.createElement('div');
    topMeta.className = 'admin-item-top';

    const indexSpan = document.createElement('span');
    indexSpan.className = 'admin-item-index';
    indexSpan.textContent = '// ' + formatIndex(index + 1);

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.category || 'Umum';

    topMeta.appendChild(indexSpan);
    topMeta.appendChild(badge);

    const title = document.createElement('h3');
    title.className = 'admin-item-title';
    title.textContent = item.title || 'Tanpa Judul';

    const summary = document.createElement('p');
    summary.className = 'admin-item-summary';
    summary.textContent = item.summary || '';

    info.appendChild(topMeta);
    info.appendChild(title);
    info.appendChild(summary);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'admin-item-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger btn-delete';
    deleteBtn.textContent = 'HAPUS \u2715';
    deleteBtn.dataset.id = item.id;

    deleteBtn.addEventListener('click', async () => {
      try {
        await deletePortfolio(item.id);
        await refreshAdminList();
      } catch (error) {
        console.error('Gagal menghapus karya:', error);
      }
    });

    actionsWrap.appendChild(deleteBtn);

    row.appendChild(thumbWrap);
    row.appendChild(info);
    row.appendChild(actionsWrap);
    listContainer.appendChild(row);
  });
}

async function refreshAdminList() {
  const items = await fetchPortfolios();
  renderAdminList(items);
}

async function updateAdminAuthView() {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');
  const adminUserInfo = document.getElementById('admin-user-info');

  if (!loginSection || !cmsDashboard) {
    return;
  }

  const user = await getSessionUser();

  if (user) {
    loginSection.classList.add('hidden');
    cmsDashboard.classList.remove('hidden');
    if (adminUserInfo) {
      adminUserInfo.textContent = 'SESI AKTIF: ' + (user.email || 'ADMIN');
    }
    await refreshAdminList();
  } else {
    cmsDashboard.classList.add('hidden');
    loginSection.classList.remove('hidden');
  }
}

async function initAdminPage() {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');

  if (!loginSection || !cmsDashboard) {
    return;
  }

  const loginForm = document.getElementById('login-form');
  const loginEmailInput = document.getElementById('login-email');
  const loginPasswordInput = document.getElementById('login-password');
  const loginError = document.getElementById('login-error');

  if (loginForm && loginEmailInput && loginPasswordInput) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (loginError) {
        loginError.classList.add('hidden');
        loginError.textContent = '';
      }

      try {
        await loginAdmin(loginEmailInput.value, loginPasswordInput.value);
        loginForm.reset();
        await updateAdminAuthView();
      } catch (error) {
        if (loginError) {
          loginError.textContent = error.message || 'Gagal login.';
          loginError.classList.remove('hidden');
        }
      }
    });
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await logoutAdmin();
      await updateAdminAuthView();
    });
  }

  const addContentForm = document.getElementById('add-content-form');
  const titleInput = document.getElementById('content-title');
  const categoryInput = document.getElementById('content-category');
  const imageUrlInput = document.getElementById('content-image-url');
  const summaryInput = document.getElementById('content-summary');
  const bodyInput = document.getElementById('content-body');
  const formFeedback = document.getElementById('form-feedback');

  if (addContentForm && titleInput && categoryInput && summaryInput && bodyInput) {
    addContentForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (formFeedback) {
        formFeedback.classList.add('hidden');
        formFeedback.textContent = '';
      }

      try {
        await createPortfolio({
          title: titleInput.value.trim(),
          category: categoryInput.value.trim(),
          image_url: imageUrlInput ? imageUrlInput.value.trim() : '',
          summary: summaryInput.value.trim(),
          content: bodyInput.value.trim()
        });

        addContentForm.reset();
        if (formFeedback) {
          formFeedback.textContent = 'Karya berhasil ditambahkan.';
          formFeedback.classList.remove('hidden');
        }
        await refreshAdminList();
      } catch (error) {
        if (formFeedback) {
          formFeedback.textContent = 'Gagal menyimpan karya: ' + (error.message || 'Terjadi kesalahan.');
          formFeedback.classList.remove('hidden');
        }
      }
    });
  }

  await updateAdminAuthView();
}

// ============================================================
// ENTRY POINT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initPublicPage();
  initAdminPage();
});
