// =========================================================================
// 1. CONFIGURAÇÃO DO SUPABASE
// =========================================================================
const SUPABASE_URL = 'https://ejbjxtxavrnhsgliukrh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_P9P5NxSD__3QO9XDsCkpcQ_2_n6vcIJ';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const STORAGE_KEY_MOVIES = 'meus_filmes_local_v1';
const STORAGE_KEY_SB_URL = 'meus_filmes_sb_url';
const STORAGE_KEY_SB_KEY = 'meus_filmes_sb_key';

// Senha para adicionar, editar e excluir filmes (altere para a senha que preferir)
const ADMIN_PASSWORD = '1234';
const STORAGE_KEY_ADMIN = 'meus_filmes_admin_unlocked';

const TMDB_API_KEY = '626a193cc1d353d01fa7ccf3815e4d18';

// =========================================================================
// 2. LISTAS DE GÊNEROS E FAIXAS DE NOTA
// =========================================================================
const GENRES = [
  'Anime',
  'Animação',
  'Ação',
  'Ficção Científica',
  'Drama',
  'Comédia',
  'Terror',
  'Suspense',
  'Aventura',
  'Fantasia',
  'Romance',
  'Documentário'
];

const RATING_RANGES = [
  { id: 'all', label: 'Todas', match: () => true },
  { id: '10', label: '10', match: (m) => !m.nao_vi && Number(m.nota) === 10 },
  { id: '9', label: '9.9 - 9', match: (m) => !m.nao_vi && Number(m.nota) >= 9.0 && Number(m.nota) <= 9.9 },
  { id: '8', label: '8.9 - 8', match: (m) => !m.nao_vi && Number(m.nota) >= 8.0 && Number(m.nota) <= 8.9 },
  { id: '7', label: '7.9 - 7', match: (m) => !m.nao_vi && Number(m.nota) >= 7.0 && Number(m.nota) <= 7.9 },
  { id: '6', label: '6.9 - 6', match: (m) => !m.nao_vi && Number(m.nota) >= 6.0 && Number(m.nota) <= 6.9 },
  { id: '5', label: '5.9 - 5', match: (m) => !m.nao_vi && Number(m.nota) >= 5.0 && Number(m.nota) <= 5.9 },
  { id: '4', label: '4.9 - 4', match: (m) => !m.nao_vi && Number(m.nota) >= 4.0 && Number(m.nota) <= 4.9 },
  { id: '3', label: '3.9 - 3', match: (m) => !m.nao_vi && Number(m.nota) >= 3.0 && Number(m.nota) <= 3.9 },
  { id: '2', label: '2.9 - 2', match: (m) => !m.nao_vi && Number(m.nota) >= 2.0 && Number(m.nota) <= 2.9 },
  { id: '1', label: '1.9 - 1', match: (m) => !m.nao_vi && Number(m.nota) >= 1.0 && Number(m.nota) <= 1.9 },
  { id: '0', label: '0.9 - 0', match: (m) => !m.nao_vi && Number(m.nota) >= 0.0 && Number(m.nota) <= 0.9 },
  { id: 'unwatched', label: 'Não vi', match: (m) => Boolean(m.nao_vi) }
];

const SAMPLE_MOVIES = [
  {
    id: 'demo-1',
    titulo: 'A Viagem de Chihiro',
    ano: 2001,
    genero: 'Anime',
    nota: 10.0,
    nao_vi: false,
    capa_url: '',
    anotacao: 'Obra-prima absoluta do Studio Ghibli. Trilha sonora e direção de arte perfeitas.',
    created_at: new Date(Date.now() - 1000000).toISOString()
  },
  {
    id: 'demo-2',
    titulo: 'Interestelar',
    ano: 2014,
    genero: 'Ficção Científica',
    nota: 9.8,
    nao_vi: false,
    capa_url: '',
    anotacao: 'Emocionante do início ao fim. A cena das ondas é inesquecível.',
    created_at: new Date(Date.now() - 2000000).toISOString()
  },
  {
    id: 'demo-3',
    titulo: 'Homem-Aranha: Através do Aranhaverso',
    ano: 2023,
    genero: 'Animação',
    nota: 9.5,
    nao_vi: false,
    capa_url: '',
    anotacao: 'Visual revolucionário, cada quadro parece uma obra de arte.',
    created_at: new Date(Date.now() - 3000000).toISOString()
  },
  {
    id: 'demo-4',
    titulo: 'John Wick 4: Baba Yaga',
    ano: 2023,
    genero: 'Ação',
    nota: 8.7,
    nao_vi: false,
    capa_url: '',
    anotacao: 'Coreografias de luta absurdas e fotografia neon incrível.',
    created_at: new Date(Date.now() - 4000000).toISOString()
  },
  {
    id: 'demo-5',
    titulo: 'Your Name (Kimi no Na wa)',
    ano: 2016,
    genero: 'Anime',
    nota: 9.2,
    nao_vi: false,
    capa_url: '',
    anotacao: 'História linda com reviravolta surpreendente.',
    created_at: new Date(Date.now() - 5000000).toISOString()
  },
  {
    id: 'demo-6',
    titulo: 'O Poderoso Chefão',
    ano: 1972,
    genero: 'Drama',
    nota: 10.0,
    nao_vi: false,
    capa_url: '',
    anotacao: 'Clássico definitivo do cinema.',
    created_at: new Date(Date.now() - 6000000).toISOString()
  },
  {
    id: 'demo-7',
    titulo: 'Duna: Parte Dois',
    ano: 2024,
    genero: 'Ficção Científica',
    nota: null,
    nao_vi: true,
    capa_url: '',
    anotacao: 'Quero assistir no fim de semana com som alto.',
    created_at: new Date(Date.now() - 7000000).toISOString()
  }
];

// =========================================================================
// 3. ESTADO DA APLICAÇÃO
// =========================================================================
const state = {
  movies: [],
  supabaseClient: null,
  isCloud: false,
  selectedRating: 'all',
  selectedGenre: 'all',
  selectedYear: 'all',
  searchQuery: '',
  sortBy: 'rating_desc',
  pendingDeleteId: null,
  isAdmin: sessionStorage.getItem('meus_filmes_admin_unlocked') === 'true',
  pendingAction: null
};

// =========================================================================
// 4. REFERÊNCIAS AOS ELEMENTOS DO HTML (DOM)
// =========================================================================
const el = {
  btnDbStatus: document.getElementById('btn-db-status'),
  dbStatusDot: document.getElementById('db-status-dot'),
  dbStatusText: document.getElementById('db-status-text'),

  statTotal: document.getElementById('stat-total'),
  statWatched: document.getElementById('stat-watched'),
  statUnwatched: document.getElementById('stat-unwatched'),
  statAvg: document.getElementById('stat-avg'),

  btnToggleForm: document.getElementById('btn-toggle-form'),
  formAddMovie: document.getElementById('form-add-movie'),
  inputTitle: document.getElementById('input-title'),
  inputYear: document.getElementById('input-year'),
  inputGenre: document.getElementById('input-genre'),
  inputRating: document.getElementById('input-rating'),
  inputUnwatched: document.getElementById('input-unwatched'),
  inputPoster: document.getElementById('input-poster'),
  inputNotes: document.getElementById('input-notes'),
  btnSubmitMovie: document.getElementById('btn-submit-movie'),

  inputSearch: document.getElementById('input-search'),
  selectSort: document.getElementById('select-sort'),
  btnClearFilters: document.getElementById('btn-clear-filters'),
  filterRatings: document.getElementById('filter-ratings'),
  filterGenres: document.getElementById('filter-genres'),
  filterYears: document.getElementById('filter-years'),
  selectFilterYear: document.getElementById('select-filter-year'),

  resultsCount: document.getElementById('results-count'),
  loadingIndicator: document.getElementById('loading-indicator'),
  moviesGrid: document.getElementById('movies-grid'),
  emptyState: document.getElementById('empty-state'),

  modalSupabase: document.getElementById('modal-supabase'),
  btnCloseSupabase: document.getElementById('btn-close-supabase'),
  sbUrl: document.getElementById('sb-url'),
  sbKey: document.getElementById('sb-key'),
  btnSaveSupabase: document.getElementById('btn-save-supabase'),
  btnDisconnectSupabase: document.getElementById('btn-disconnect-supabase'),
  btnCopySql: document.getElementById('btn-copy-sql'),
  sqlCode: document.getElementById('sql-code'),

  modalEdit: document.getElementById('modal-edit'),
  btnCloseEdit: document.getElementById('btn-close-edit'),
  formEditMovie: document.getElementById('form-edit-movie'),
  editId: document.getElementById('edit-id'),
  editTitle: document.getElementById('edit-title'),
  editYear: document.getElementById('edit-year'),
  editGenre: document.getElementById('edit-genre'),
  editRating: document.getElementById('edit-rating'),
  editUnwatched: document.getElementById('edit-unwatched'),
  editPoster: document.getElementById('edit-poster'),
  editNotes: document.getElementById('edit-notes'),
  btnCancelEdit: document.getElementById('btn-cancel-edit'),

  modalDelete: document.getElementById('modal-delete'),
  deleteMovieName: document.getElementById('delete-movie-name'),
  btnCancelDelete: document.getElementById('btn-cancel-delete'),
  btnConfirmDelete: document.getElementById('btn-confirm-delete'),

  btnAdminLock: document.getElementById('btn-admin-lock'),
  adminLockIcon: document.getElementById('admin-lock-icon'),
  adminLockText: document.getElementById('admin-lock-text'),

  modalPassword: document.getElementById('modal-password'),
  btnClosePassword: document.getElementById('btn-close-password'),
  btnCancelPassword: document.getElementById('btn-cancel-password'),
  formPassword: document.getElementById('form-password'),
  inputAdminEmail: document.getElementById('input-admin-email'),
  inputAdminPassword: document.getElementById('input-admin-password'),
  passwordError: document.getElementById('password-error'),

  toastContainer: document.getElementById('toast-container')
};

// =========================================================================
// 5. FUNÇÕES AUXILIARES
// =========================================================================
function normalizeSupabaseUrl(url) {
  if (!url) return '';
  return url.trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text ?? '';
  return div.innerHTML;
}

function normalizeTitle(title) {
  return (title || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseYear(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(String(value).trim());
  if (!Number.isInteger(n) || n < 1888 || n > 2099) return null;
  return n;
}

function getMovieYear(movie) {
  const explicitYear = parseYear(movie.ano);
  if (explicitYear) return explicitYear;
  if (movie.created_at) {
    const d = new Date(movie.created_at);
    if (!Number.isNaN(d.getTime())) return d.getUTCFullYear();
  }
  return null;
}

function findDuplicateMovie(titulo, ano, ignoreId = null) {
  const targetNorm = normalizeTitle(titulo);
  const targetYear = parseYear(ano);

  return state.movies.find((m) => {
    if (ignoreId !== null && String(m.id) === String(ignoreId)) return false;
    const sameTitle = normalizeTitle(m.titulo) === targetNorm;
    if (!sameTitle) return false;

    const existingYear = parseYear(m.ano);
    if (targetYear && existingYear) {
      return targetYear === existingYear;
    }
    return true;
  });
}

function setLoading(isLoading) {
  el.loadingIndicator.classList.toggle('hidden', !isLoading);
  el.loadingIndicator.classList.toggle('flex', isLoading);
}

function showToast(message, type = 'info') {
  const styles = {
    success: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200',
    error: 'bg-red-950/95 border-red-500/40 text-red-200',
    info: 'bg-zinc-900/95 border-zinc-700 text-zinc-100'
  };

  const toast = document.createElement('div');
  toast.className = `toast-enter pointer-events-auto px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium shadow-xl ${styles[type] || styles.info}`;
  toast.textContent = message;
  el.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

function openModal(modalEl) {
  modalEl.classList.remove('hidden');
  modalEl.classList.add('flex');
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
  modalEl.classList.remove('flex');
}

function updateAdminUI() {
  if (state.isAdmin) {
    el.btnAdminLock.className =
      'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20';
    el.adminLockIcon.textContent = '🔓';
    el.adminLockText.textContent = 'Desbloqueado';
    el.btnAdminLock.title = 'Clique para bloquear novamente';
  } else {
    el.btnAdminLock.className =
      'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white';
    el.adminLockIcon.textContent = '🔒';
    el.adminLockText.textContent = 'Bloqueado';
    el.btnAdminLock.title = 'Desbloquear para adicionar, editar ou excluir filmes';
  }

  if (el.formAddMovie) {
    el.formAddMovie.classList.toggle('opacity-60', !state.isAdmin);
  }
}

async function syncAuthState(session) {
  state.isAdmin = Boolean(session?.user);
  updateAdminUI();
}

supabaseClient.auth.onAuthStateChange((_event, session) => {
  syncAuthState(session);
});

supabaseClient.auth.getSession().then(({ data }) => {
  syncAuthState(data?.session || null);
});

function requireAdmin(actionCallback) {
  if (state.isAdmin) {
    actionCallback();
    return;
  }
  state.pendingAction = actionCallback;
  el.inputAdminPassword.value = '';
  el.passwordError.classList.add('hidden');
  openModal(el.modalPassword);
  setTimeout(() => el.inputAdminPassword.focus(), 50);
}

function getRatingBadgeStyle(movie) {
  if (movie.nao_vi) {
    return 'bg-purple-950/95 text-purple-200 border-purple-400/80 shadow-md shadow-black/60';
  }
  const n = Number(movie.nota);
  if (n >= 9) return 'bg-zinc-950/95 text-amber-300 border-amber-400/90 shadow-md shadow-black/60';
  if (n >= 7) return 'bg-zinc-950/95 text-emerald-300 border-emerald-400/90 shadow-md shadow-black/60';
  if (n >= 5) return 'bg-zinc-950/95 text-sky-300 border-sky-400/90 shadow-md shadow-black/60';
  return 'bg-zinc-950/95 text-rose-200 border-rose-400/90 shadow-md shadow-black/60';
}

function getPosterGradient(genre) {
  const gradients = {
    'Anime': 'from-pink-600/30 via-purple-700/30 to-indigo-900/40',
    'Animação': 'from-sky-500/30 via-cyan-600/30 to-blue-900/40',
    'Ação': 'from-orange-600/30 via-red-700/30 to-zinc-900/40',
    'Ficção Científica': 'from-indigo-600/30 via-violet-700/30 to-slate-900/40',
    'Drama': 'from-amber-600/30 via-stone-700/30 to-zinc-900/40',
    'Comédia': 'from-yellow-500/30 via-amber-600/30 to-orange-900/40',
    'Terror': 'from-red-800/40 via-zinc-900/60 to-black/80',
    'Suspense': 'from-slate-700/40 via-zinc-800/50 to-black/70',
    'Aventura': 'from-emerald-600/30 via-teal-700/30 to-zinc-900/40',
    'Fantasia': 'from-fuchsia-600/30 via-purple-700/30 to-indigo-900/40',
    'Romance': 'from-rose-500/30 via-pink-600/30 to-purple-900/40',
    'Documentário': 'from-teal-600/30 via-emerald-800/30 to-zinc-900/40'
  };
  return gradients[genre] || 'from-zinc-700/30 via-zinc-800/40 to-zinc-900/60';
}

// =========================================================================
// 6. BANCO DE DADOS (SUPABASE + FALLBACK LOCAL)
// =========================================================================
function updateDbStatusUI() {
  if (state.isCloud) {
    el.btnDbStatus.className =
      'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20';
    el.dbStatusDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400';
    el.dbStatusText.textContent = 'Supabase Conectado';
  } else {
    el.btnDbStatus.className =
      'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20';
    el.dbStatusDot.className = 'w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse';
    el.dbStatusText.textContent = 'Modo Local';
  }
}

function loadLocalMovies() {
  const saved = localStorage.getItem(STORAGE_KEY_MOVIES);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return [...SAMPLE_MOVIES];
    }
  }
  localStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(SAMPLE_MOVIES));
  return [...SAMPLE_MOVIES];
}

function saveLocalMovies() {
  localStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(state.movies));
}

async function initDatabase(customUrl, customKey) {
  const rawUrl = customUrl ?? localStorage.getItem(STORAGE_KEY_SB_URL) ?? SUPABASE_URL;
  const rawKey = customKey ?? localStorage.getItem(STORAGE_KEY_SB_KEY) ?? SUPABASE_ANON_KEY;

  const url = normalizeSupabaseUrl(rawUrl);
  const key = (rawKey || '').trim();

  el.sbUrl.value = url;
  el.sbKey.value = key;

  if (url && key && window.supabase && typeof window.supabase.createClient === 'function') {
    setLoading(true);
    try {
      const client = window.supabase.createClient(url, key);
      const { data, error } = await client
        .from('filmes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      state.supabaseClient = client;
      state.isCloud = true;
      state.movies = data || [];
      updateDbStatusUI();
      renderAll();
      setLoading(false);
      return true;
    } catch (err) {
      console.error('Erro ao conectar no Supabase:', err);
      state.supabaseClient = null;
      state.isCloud = false;
      state.movies = loadLocalMovies();
      updateDbStatusUI();
      renderAll();
      setLoading(false);
      showToast('Não foi possível conectar ao Supabase. Usando Modo Local.', 'error');
      return false;
    }
  }

  state.supabaseClient = null;
  state.isCloud = false;
  state.movies = loadLocalMovies();
  updateDbStatusUI();
  renderAll();
  return false;
}

async function createMovie(payload) {
  if (state.isCloud && state.supabaseClient) {
    setLoading(true);
    const { data, error } = await state.supabaseClient
      .from('filmes')
      .insert([payload])
      .select()
      .single();
    setLoading(false);

    if (error) {
      console.error('Erro ao salvar filme:', error);
      showToast('Erro ao salvar no Supabase: ' + error.message, 'error');
      return false;
    }
    state.movies.unshift(data);
    return true;
  }

  const newMovie = {
    ...payload,
    id: 'local-' + Date.now(),
    created_at: new Date().toISOString()
  };
  state.movies.unshift(newMovie);
  saveLocalMovies();
  return true;
}

async function updateMovie(id, payload) {
  if (state.isCloud && state.supabaseClient) {
    setLoading(true);
    const { data, error } = await state.supabaseClient
      .from('filmes')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    setLoading(false);

    if (error) {
      console.error('Erro ao atualizar filme:', error);
      showToast('Erro ao atualizar no Supabase: ' + error.message, 'error');
      return false;
    }
    state.movies = state.movies.map((m) => (String(m.id) === String(id) ? data : m));
    return true;
  }

  state.movies = state.movies.map((m) => (String(m.id) === String(id) ? { ...m, ...payload } : m));
  saveLocalMovies();
  return true;
}

async function deleteMovie(id) {
  if (state.isCloud && state.supabaseClient) {
    setLoading(true);
    const { error } = await state.supabaseClient.from('filmes').delete().eq('id', id);
    setLoading(false);

    if (error) {
      console.error('Erro ao excluir filme:', error);
      showToast('Erro ao excluir no Supabase: ' + error.message, 'error');
      return false;
    }
    state.movies = state.movies.filter((m) => String(m.id) !== String(id));
    return true;
  }

  state.movies = state.movies.filter((m) => String(m.id) !== String(id));
  saveLocalMovies();
  return true;
}

// =========================================================================
// 7. RENDERIZAÇÃO DA INTERFACE
// =========================================================================
function populateGenreSelects() {
  const optionsHtml = GENRES.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
  el.inputGenre.innerHTML = optionsHtml;
  el.editGenre.innerHTML = optionsHtml;
}

function renderStats() {
  const total = state.movies.length;
  const unwatched = state.movies.filter((m) => m.nao_vi).length;
  const watchedList = state.movies.filter((m) => !m.nao_vi && m.nota !== null && m.nota !== '');
  const watched = total - unwatched;

  const avg =
    watchedList.length > 0
      ? (watchedList.reduce((acc, m) => acc + Number(m.nota), 0) / watchedList.length).toFixed(1)
      : '0.0';

  el.statTotal.textContent = total;
  el.statWatched.textContent = watched;
  el.statUnwatched.textContent = unwatched;
  el.statAvg.textContent = avg;
}

function renderFilters() {
  el.filterRatings.innerHTML = RATING_RANGES.map((range) => {
    const count = state.movies.filter((m) => range.match(m)).length;
    const isActive = state.selectedRating === range.id;
    const base =
      'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5';
    const activeClass =
      range.id === 'unwatched'
        ? 'bg-purple-500/20 border-purple-400 text-purple-200'
        : 'bg-amber-500/20 border-amber-400 text-amber-200';
    const inactiveClass = 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200';

    return `
      <button type="button" data-rating="${range.id}" class="${base} ${isActive ? activeClass : inactiveClass}">
        <span>${range.label}</span>
        <span class="px-1.5 py-0.5 rounded-md text-[10px] bg-black/30">${count}</span>
      </button>
    `;
  }).join('');

  const allGenres = ['all', ...GENRES];
  el.filterGenres.innerHTML = allGenres
    .map((genre) => {
      const label = genre === 'all' ? 'Todos' : genre;
      const count =
        genre === 'all'
          ? state.movies.length
          : state.movies.filter((m) => m.genero === genre).length;
      const isActive = state.selectedGenre === genre;
      const base =
        'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5';
      const activeClass = 'bg-indigo-500/20 border-indigo-400 text-indigo-200';
      const inactiveClass = 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200';

      return `
        <button type="button" data-genre="${escapeHtml(genre)}" class="${base} ${isActive ? activeClass : inactiveClass}">
          <span>${escapeHtml(label)}</span>
          <span class="px-1.5 py-0.5 rounded-md text-[10px] bg-black/30">${count}</span>
        </button>
      `;
    })
    .join('');

  const years = [...new Set(state.movies.map(getMovieYear).filter(Boolean))].sort((a, b) => b - a);

  if (el.selectFilterYear) {
    const current = state.selectedYear;
    el.selectFilterYear.innerHTML =
      `<option value="all">Todos os anos</option>` +
      years.map((y) => `<option value="${y}">${y}</option>`).join('');
    el.selectFilterYear.value = years.includes(Number(current)) ? String(current) : 'all';
    if (el.selectFilterYear.value !== String(current)) {
      state.selectedYear = 'all';
    }
  }

  if (el.filterYears) {
    const yearItems = ['all', ...years];
    el.filterYears.innerHTML = yearItems
      .map((yr) => {
        const isActive = String(state.selectedYear) === String(yr);
        const count =
          yr === 'all'
            ? state.movies.length
            : state.movies.filter((m) => getMovieYear(m) === yr).length;
        const base =
          'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5';
        const activeClass = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
        const inactiveClass = 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200';

        return `
          <button type="button" data-year="${yr}" class="${base} ${isActive ? activeClass : inactiveClass}">
            <span>${yr === 'all' ? 'Todos' : yr}</span>
            <span class="px-1.5 py-0.5 rounded-md text-[10px] bg-black/30">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  const hasActiveFilter =
    state.selectedRating !== 'all' ||
    state.selectedGenre !== 'all' ||
    state.selectedYear !== 'all' ||
    state.searchQuery.trim() !== '';
  el.btnClearFilters.classList.toggle('hidden', !hasActiveFilter);
}

function getFilteredAndSortedMovies() {
  const ratingObj = RATING_RANGES.find((r) => r.id === state.selectedRating) || RATING_RANGES[0];
  const query = state.searchQuery.trim().toLowerCase();

  let list = state.movies.filter((movie) => {
    const matchRating = ratingObj.match(movie);
    const matchGenre = state.selectedGenre === 'all' || movie.genero === state.selectedGenre;
    const matchYear =
      state.selectedYear === 'all' || String(getMovieYear(movie)) === String(state.selectedYear);
    const matchSearch =
      !query ||
      (movie.titulo || '').toLowerCase().includes(query) ||
      (movie.anotacao || '').toLowerCase().includes(query);
    return matchRating && matchGenre && matchYear && matchSearch;
  });

  list.sort((a, b) => {
    if (state.sortBy === 'rating_desc') {
      const na = a.nao_vi ? -1 : Number(a.nota ?? -1);
      const nb = b.nao_vi ? -1 : Number(b.nota ?? -1);
      return nb - na;
    }
    if (state.sortBy === 'rating_asc') {
      const na = a.nao_vi ? 99 : Number(a.nota ?? 99);
      const nb = b.nao_vi ? 99 : Number(b.nota ?? 99);
      return na - nb;
    }
    if (state.sortBy === 'title_asc') {
      return (a.titulo || '').localeCompare(b.titulo || '', 'pt-BR');
    }
    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
  });

  return list;
}

function renderMoviesGrid() {
  const list = getFilteredAndSortedMovies();
  el.resultsCount.textContent = list.length;

  if (list.length === 0) {
    el.moviesGrid.innerHTML = '';
    el.emptyState.classList.remove('hidden');
    return;
  }

  el.emptyState.classList.add('hidden');
  el.moviesGrid.innerHTML = list
    .map((movie) => {
      const badgeStyle = getRatingBadgeStyle(movie);
      const badgeLabel = movie.nao_vi
        ? 'Não vi'
        : movie.nota !== null && movie.nota !== ''
          ? `★ ${Number(movie.nota).toFixed(1)}`
          : 'Sem nota';
      const year = parseYear(movie.ano);

      const coverHtml = movie.capa_url
        ? `<img src="${escapeHtml(movie.capa_url)}" alt="${escapeHtml(movie.titulo)}" class="w-full h-44 object-cover" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
           <div class="hidden w-full h-44 bg-gradient-to-br ${getPosterGradient(movie.genero)} items-center justify-center p-4 text-center">
             <span class="text-sm font-bold text-white/80 line-clamp-2">${escapeHtml(movie.titulo)}</span>
           </div>`
        : `<div class="w-full h-44 bg-gradient-to-br ${getPosterGradient(movie.genero)} flex flex-col items-center justify-center p-4 text-center">
             <svg class="w-9 h-9 text-white/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
             </svg>
             <span class="text-xs font-semibold text-white/70 uppercase tracking-wider">${escapeHtml(movie.genero)}</span>
           </div>`;

      return `
        <article class="movie-card bg-zinc-900/80 border border-zinc-800/90 hover:border-zinc-700 rounded-2xl overflow-hidden flex flex-col shadow-lg">
          <div class="relative">
            ${coverHtml}
            <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold border backdrop-blur-sm ${badgeStyle}">
              ${badgeLabel}
            </span>
          </div>

          <div class="p-4 flex-1 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <span class="inline-block text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300">
                  ${escapeHtml(movie.genero)}
                </span>
                ${
                  year
                    ? `<span class="inline-block text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-700/80 text-zinc-400">${year}</span>`
                    : ''
                }
              </div>
              <h3 class="text-base font-bold text-white leading-snug line-clamp-2">
                ${escapeHtml(movie.titulo)}
              </h3>
              ${
                movie.anotacao
                  ? `<p class="text-xs text-zinc-400 mt-1.5 line-clamp-3 leading-relaxed">${escapeHtml(movie.anotacao)}</p>`
                  : `<p class="text-xs text-zinc-600 italic mt-1.5">Sem anotação</p>`
              }
            </div>

            <div class="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800/70">
              <button
                type="button"
                data-action="edit"
                data-id="${escapeHtml(String(movie.id))}"
                class="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
              >
                Editar
              </button>
              <button
                type="button"
                data-action="delete"
                data-id="${escapeHtml(String(movie.id))}"
                class="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-xs font-medium text-red-400 transition-colors cursor-pointer"
              >
                Excluir
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAll() {
  renderStats();
  renderFilters();
  renderMoviesGrid();
}

// =========================================================================
// 8. EVENTOS E INTERAÇÕES
// =========================================================================
function setupEvents() {
  el.btnToggleForm.addEventListener('click', () => {
    const isHidden = el.formAddMovie.classList.toggle('hidden');
    el.btnToggleForm.textContent = isHidden ? 'Mostrar' : 'Ocultar';
  });

  el.inputUnwatched.addEventListener('change', () => {
    el.inputRating.disabled = el.inputUnwatched.checked;
    if (el.inputUnwatched.checked) el.inputRating.value = '';
  });

  el.editUnwatched.addEventListener('change', () => {
    el.editRating.disabled = el.editUnwatched.checked;
    if (el.editUnwatched.checked) el.editRating.value = '';
  });

  el.formAddMovie.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = el.inputTitle.value.trim();
    const ano = parseYear(el.inputYear?.value);
    const genero = el.inputGenre.value;
    const nao_vi = el.inputUnwatched.checked;
    const rawNota = el.inputRating.value.trim();

    if (!titulo) return;

    const duplicate = findDuplicateMovie(titulo, ano);
    if (duplicate) {
      const dupYear = parseYear(duplicate.ano);
      showToast(
        `"${duplicate.titulo}"${dupYear ? ` (${dupYear})` : ''} já está no catálogo.`,
        'error'
      );
      return;
    }

    if (!nao_vi && rawNota === '') {
      showToast('Informe uma nota de 0 a 10 ou marque "Ainda não vi".', 'error');
      el.inputRating.focus();
      return;
    }

    const nota = nao_vi ? null : Math.min(10, Math.max(0, Number(rawNota)));
    const payload = {
      titulo,
      ano,
      genero,
      nota,
      nao_vi,
      capa_url: el.inputPoster.value.trim() || null,
      anotacao: el.inputNotes.value.trim() || null
    };

    requireAdmin(async () => {
      const ok = await createMovie(payload);
      if (ok) {
        el.formAddMovie.reset();
        el.inputRating.disabled = false;
        renderAll();
        showToast(`"${titulo}" adicionado ao catálogo!`, 'success');
      }
    });
  });

  el.inputSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderFilters();
    renderMoviesGrid();
  });

  el.selectSort.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderMoviesGrid();
  });

  el.btnClearFilters.addEventListener('click', () => {
    state.selectedRating = 'all';
    state.selectedGenre = 'all';
    state.selectedYear = 'all';
    state.searchQuery = '';
    el.inputSearch.value = '';
    renderAll();
  });

  el.filterRatings.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-rating]');
    if (!btn) return;
    state.selectedRating = btn.dataset.rating;
    renderFilters();
    renderMoviesGrid();
  });

  el.filterGenres.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-genre]');
    if (!btn) return;
    state.selectedGenre = btn.dataset.genre;
    renderFilters();
    renderMoviesGrid();
  });

  el.filterYears?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-year]');
    if (!btn) return;
    state.selectedYear = btn.dataset.year;
    renderFilters();
    renderMoviesGrid();
  });

  el.selectFilterYear?.addEventListener('change', (e) => {
    state.selectedYear = e.target.value;
    renderFilters();
    renderMoviesGrid();
  });

  el.moviesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;

    const id = btn.dataset.id;
    const movie = state.movies.find((m) => String(m.id) === String(id));
    if (!movie) return;

    if (btn.dataset.action === 'edit') {
      requireAdmin(() => {
        el.editId.value = movie.id;
        el.editTitle.value = movie.titulo || '';
        if (el.editYear) el.editYear.value = parseYear(movie.ano) || '';
        el.editGenre.value = movie.genero || GENRES[0];
        el.editUnwatched.checked = Boolean(movie.nao_vi);
        el.editRating.disabled = Boolean(movie.nao_vi);
        el.editRating.value = movie.nao_vi || movie.nota === null ? '' : movie.nota;
        el.editPoster.value = movie.capa_url || '';
        el.editNotes.value = movie.anotacao || '';
        openModal(el.modalEdit);
      });
    }

    if (btn.dataset.action === 'delete') {
      requireAdmin(() => {
        state.pendingDeleteId = movie.id;
        el.deleteMovieName.textContent = `Remover "${movie.titulo}" permanentemente?`;
        openModal(el.modalDelete);
      });
    }
  });

  el.formEditMovie.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = el.editId.value;
    const titulo = el.editTitle.value.trim();
    const ano = parseYear(el.editYear?.value);
    const genero = el.editGenre.value;
    const nao_vi = el.editUnwatched.checked;
    const rawNota = el.editRating.value.trim();

    const duplicate = findDuplicateMovie(titulo, ano, id);
    if (duplicate) {
      showToast(`Já existe outro filme com "${duplicate.titulo}" no catálogo.`, 'error');
      return;
    }

    if (!nao_vi && rawNota === '') {
      showToast('Informe uma nota de 0 a 10 ou marque "Ainda não vi".', 'error');
      return;
    }

    const payload = {
      titulo,
      ano,
      genero,
      nota: nao_vi ? null : Math.min(10, Math.max(0, Number(rawNota))),
      nao_vi,
      capa_url: el.editPoster.value.trim() || null,
      anotacao: el.editNotes.value.trim() || null
    };

    const ok = await updateMovie(id, payload);
    if (ok) {
      closeModal(el.modalEdit);
      renderAll();
      showToast('Filme atualizado!', 'success');
    }
  });

  el.btnConfirmDelete.addEventListener('click', async () => {
    if (!state.pendingDeleteId) return;
    const ok = await deleteMovie(state.pendingDeleteId);
    if (ok) {
      state.pendingDeleteId = null;
      closeModal(el.modalDelete);
      renderAll();
      showToast('Filme excluído.', 'info');
    }
  });

  el.btnDbStatus.addEventListener('click', () => openModal(el.modalSupabase));
  el.btnCloseSupabase.addEventListener('click', () => closeModal(el.modalSupabase));
  el.btnCloseEdit.addEventListener('click', () => closeModal(el.modalEdit));
  el.btnCancelEdit.addEventListener('click', () => closeModal(el.modalEdit));
  el.btnCancelDelete.addEventListener('click', () => closeModal(el.modalDelete));

  el.btnAdminLock.addEventListener('click', async () => {
    if (state.isAdmin) {
      if (supabaseClient) {
        await supabaseClient.auth.signOut();
      }
      state.isAdmin = false;
      sessionStorage.removeItem(STORAGE_KEY_ADMIN);
      updateAdminUI();
      showToast('Catálogo bloqueado (Modo Somente Leitura).', 'info');
    } else {
      requireAdmin(() => {
        showToast('Modo Admin desbloqueado!', 'success');
      });
    }
  });

  el.btnClosePassword.addEventListener('click', () => {
    state.pendingAction = null;
    closeModal(el.modalPassword);
  });
  el.btnCancelPassword.addEventListener('click', () => {
    state.pendingAction = null;
    closeModal(el.modalPassword);
  });

  el.formPassword.addEventListener('submit', async (e) => {
    e.preventDefault();
    el.passwordError?.classList.add('hidden');

    const email = (el.inputAdminEmail?.value || '').trim();
    const password = el.inputAdminPassword?.value || '';
    const client = state.supabaseClient || supabaseClient;

    if (!client) {
      el.passwordError.textContent = 'Cliente do Supabase não inicializado.';
      el.passwordError.classList.remove('hidden');
      return;
    }

    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data?.session) {
      el.passwordError.textContent = error?.message || 'E-mail ou senha incorretos.';
      el.passwordError.classList.remove('hidden');
      el.inputAdminPassword?.select();
      return;
    }

    state.isAdmin = true;
    sessionStorage.setItem(STORAGE_KEY_ADMIN, 'true');
    updateAdminUI();
    closeModal(el.modalPassword);
    showToast('Modo Admin desbloqueado!', 'success');

    const action = state.pendingAction;
    state.pendingAction = null;
    if (typeof action === 'function') {
      action();
    }
  });

  [el.modalSupabase, el.modalEdit, el.modalDelete, el.modalPassword].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  el.btnSaveSupabase.addEventListener('click', async () => {
    const url = normalizeSupabaseUrl(el.sbUrl.value);
    const key = el.sbKey.value.trim();

    if (!url || !key) {
      showToast('Preencha a Project URL e a chave pública.', 'error');
      return;
    }

    localStorage.setItem(STORAGE_KEY_SB_URL, url);
    localStorage.setItem(STORAGE_KEY_SB_KEY, key);

    const connected = await initDatabase(url, key);
    if (connected) {
      closeModal(el.modalSupabase);
      showToast('Conectado ao Supabase com sucesso!', 'success');
    }
  });

  el.btnDisconnectSupabase.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY_SB_URL);
    localStorage.removeItem(STORAGE_KEY_SB_KEY);
    state.supabaseClient = null;
    state.isCloud = false;
    state.movies = loadLocalMovies();
    updateDbStatusUI();
    renderAll();
    closeModal(el.modalSupabase);
    showToast('Modo Local ativado.', 'info');
  });

  el.btnCopySql.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.sqlCode.textContent);
      showToast('SQL copiado para a área de transferência!', 'success');
    } catch {
      showToast('Selecione e copie o SQL manualmente.', 'info');
    }
  });
}

// =========================================================================
// 9. INICIALIZAÇÃO
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  populateGenreSelects();
  updateAdminUI();
  setupEvents();
  initDatabase();
});

// =========================================================================
// 10. AUTOCOMPLETE E PREENCHIMENTO AUTOMÁTICO VIA TMDB
// =========================================================================
const TMDB_GENRE_MAP = {
  16: 'Animação',
  28: 'Ação',
  10759: 'Ação',
  878: 'Ficção Científica',
  10765: 'Ficção Científica',
  18: 'Drama',
  35: 'Comédia',
  27: 'Terror',
  53: 'Suspense',
  9648: 'Suspense',
  12: 'Aventura',
  14: 'Fantasia',
  10749: 'Romance',
  99: 'Documentário'
};

function mapTmdbGenre(item) {
  const ids = item.genre_ids || [];
  if (ids.includes(16) && item.original_language === 'ja') {
    return 'Anime';
  }
  for (const id of ids) {
    if (TMDB_GENRE_MAP[id]) return TMDB_GENRE_MAP[id];
  }
  return GENRES[0];
}

function setupTmdbAutocomplete() {
  const inputTitle = document.getElementById('input-title');
  const box = document.getElementById('tmdb-suggestions');
  if (!inputTitle || !box) return;

  let debounceTimer = null;

  inputTitle.addEventListener('input', () => {
    const query = inputTitle.value.trim();
    clearTimeout(debounceTimer);

    if (!TMDB_API_KEY || TMDB_API_KEY === 'COLE_SUA_CHAVE_TMDB_AQUI' || query.length < 2) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    debounceTimer = setTimeout(async () => {
      try {
        const url = `https://api.themoviedb.org/3/search/multi?api_key=${encodeURIComponent(TMDB_API_KEY)}&language=pt-BR&query=${encodeURIComponent(query)}`;
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();

        const results = (data.results || [])
          .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
          .slice(0, 6);

        if (results.length === 0) {
          box.classList.add('hidden');
          box.innerHTML = '';
          return;
        }

        box.innerHTML = results
          .map((item, idx) => {
            const title = item.title || item.name || 'Sem título';
            const year = (item.release_date || item.first_air_date || '').slice(0, 4);
            const tipo = item.media_type === 'tv' ? 'Série/Anime' : 'Filme';
            const thumb = item.poster_path
              ? `<img src="https://image.tmdb.org/t/p/w92${item.poster_path}" alt="" class="w-9 h-13 object-cover rounded-md shrink-0 bg-zinc-800" />`
              : `<div class="w-9 h-13 rounded-md bg-zinc-800 flex items-center justify-center text-zinc-500 text-xs shrink-0">🎬</div>`;

            return `
              <button
                type="button"
                data-tmdb-index="${idx}"
                class="w-full px-3 py-2.5 flex items-center gap-3 text-left hover:bg-zinc-800 transition-colors border-b border-zinc-800/70 last:border-b-0 cursor-pointer"
              >
                ${thumb}
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-medium text-white truncate">${escapeHtml(title)}</p>
                  <p class="text-xs text-zinc-400">${tipo}${year ? ' • ' + year : ''}</p>
                </div>
              </button>
            `;
          })
          .join('');

        box.classList.remove('hidden');

        box.querySelectorAll('button[data-tmdb-index]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const chosen = results[Number(btn.dataset.tmdbIndex)];
            if (!chosen) return;

            const chosenTitle = chosen.title || chosen.name || '';
            const chosenYear = parseYear((chosen.release_date || chosen.first_air_date || '').slice(0, 4));
            const duplicate = findDuplicateMovie(chosenTitle, chosenYear);

            if (duplicate) {
              box.classList.add('hidden');
              box.innerHTML = '';
              showToast(`"${duplicate.titulo}" já está no seu catálogo.`, 'error');
              return;
            }

            el.inputTitle.value = chosenTitle;
            if (el.inputYear) el.inputYear.value = chosenYear || '';
            el.inputGenre.value = mapTmdbGenre(chosen);
            el.inputPoster.value = chosen.poster_path
              ? `https://image.tmdb.org/t/p/w500${chosen.poster_path}`
              : '';
            el.inputNotes.value = chosen.overview || '';

            box.classList.add('hidden');
            box.innerHTML = '';
            showToast('Capa, ano, gênero e sinopse preenchidos!', 'success');
          });
        });
      } catch (err) {
        console.error('Erro ao buscar no TMDB:', err);
      }
    }, 350);
  });

  document.addEventListener('click', (e) => {
    if (!inputTitle.contains(e.target) && !box.contains(e.target)) {
      box.classList.add('hidden');
    }
  });

  inputTitle.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') box.classList.add('hidden');
  });
}

document.addEventListener('DOMContentLoaded', setupTmdbAutocomplete);