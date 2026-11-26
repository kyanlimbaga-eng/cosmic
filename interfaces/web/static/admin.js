// ── State ──────────────────────────────────────────────
let token = localStorage.getItem('admin_token') || null;
let books = [];

// ── Auth ────────────────────────────────────────────────
function showDashboard() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
  fetchBooks();
}

function showLogin() {
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('dashboard').style.display = 'none';
}

if (token) {
  showDashboard();
} else {
  showLogin();
}

// ── Login ───────────────────────────────────────────────
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorEl = document.getElementById('login-error');

  try {
    const res = await fetch('/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      errorEl.textContent = data.error || 'Login failed';
      errorEl.style.display = 'block';
      return;
    }

    token = data.token;
    localStorage.setItem('admin_token', token);
    errorEl.style.display = 'none';
    showDashboard();
  } catch (err) {
    errorEl.textContent = 'Connection error. Is the server running?';
    errorEl.style.display = 'block';
  }
});

// ── Logout ──────────────────────────────────────────────
document.getElementById('logout-btn').addEventListener('click', () => {
  token = null;
  localStorage.removeItem('admin_token');
  showLogin();
});

// ── Fetch Books ──────────────────────────────────────────
async function fetchBooks() {
  try {
    const res = await fetch('/admin/books', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (res.status === 401) {
      token = null;
      localStorage.removeItem('admin_token');
      showLogin();
      return;
    }

    const data = await res.json();
    books = data.books || [];
    renderBooks();
    document.getElementById('stat-books').textContent = books.length;
  } catch (err) {
    console.error('Failed to fetch books:', err);
  }
}

// ── Render Books Table ───────────────────────────────────
function renderBooks() {
  const tbody = document.getElementById('books-tbody');

  if (books.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-books"><div class="icon">📚</div><p>No books yet. Click "Add Book" to get started.</p></td></tr>';
    return;
  }

  tbody.innerHTML = books.map(book => `
    <tr>
      <td><span class="book-id">#${book.id}</span></td>
      <td><span class="book-title-cell">${escapeHtml(book.title)}</span></td>
      <td><span class="book-author-cell">${escapeHtml(book.author)}</span></td>
      <td>${escapeHtml(book.shelf || '—')}</td>
      <td>
        <div class="tag-list">
          ${(book.tags || []).map(t => `<span class="tag-badge">${escapeHtml(t)}</span>`).join('')}
        </div>
      </td>
      <td>
        <div class="book-actions">
          <button class="edit-btn" onclick="openEditModal(${book.id})">Edit</button>
          <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

// ── Modal Logic ─────────────────────────────────────────
const modalOverlay = document.getElementById('modal-overlay');
const bookForm = document.getElementById('book-form');
const tagWrap = document.getElementById('tag-wrap');
let currentTags = [];

tagWrap.addEventListener('click', () => document.getElementById('tag-input').focus());

document.getElementById('tag-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = document.getElementById('tag-input').value.trim().replace(',', '');
    if (val && !currentTags.includes(val)) {
      currentTags.push(val);
      renderTags();
    }
    document.getElementById('tag-input').value = '';
  }
});

function renderTags() {
  const inputHtml = '<input class="tag-input" id="tag-input" placeholder="Add a tag..."/>';
  const chips = currentTags.map(t =>
    `<span class="tag-chip">${escapeHtml(t)} <span onclick="event.stopPropagation();removeTag('${escapeHtml(t)}')">×</span></span>`
  ).join('');
  tagWrap.innerHTML = chips + inputHtml;
  document.getElementById('tag-input').addEventListener('keydown', arguments.callee);
}

function removeTag(tag) {
  currentTags = currentTags.filter(t => t !== tag);
  renderTags();
}

function openAddModal() {
  document.getElementById('modal-title').textContent = 'Add Book';
  document.getElementById('book-id').value = '';
  document.getElementById('book-title').value = '';
  document.getElementById('book-author').value = '';
  document.getElementById('book-shelf').value = '';
  currentTags = [];
  renderTags();
  modalOverlay.classList.add('active');
}

function openEditModal(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;

  document.getElementById('modal-title').textContent = 'Edit Book';
  document.getElementById('book-id').value = book.id;
  document.getElementById('book-title').value = book.title;
  document.getElementById('book-author').value = book.author;
  document.getElementById('book-shelf').value = book.shelf || '';
  currentTags = [...(book.tags || [])];
  renderTags();
  modalOverlay.classList.add('active');
}

document.getElementById('add-book-btn').addEventListener('click', openAddModal);
document.getElementById('modal-cancel').addEventListener('click', () => modalOverlay.classList.remove('active'));
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });

// ── Save Book (Create / Update) ─────────────────────────
bookForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('book-id').value;
  const bookData = {
    title: document.getElementById('book-title').value,
    author: document.getElementById('book-author').value,
    shelf: document.getElementById('book-shelf').value,
    tags: currentTags
  };

  const url = id ? `/admin/books/${id}` : '/admin/books';
  const method = id ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(bookData)
    });

    if (res.ok) {
      modalOverlay.classList.remove('active');
      fetchBooks();
    } else {
      const data = await res.json();
      alert(data.error || 'Failed to save book');
    }
  } catch (err) {
    alert('Connection error');
  }
});

// ── Delete Book ──────────────────────────────────────────
async function deleteBook(id) {
  if (!confirm('Are you sure you want to delete this book?')) return;

  try {
    const res = await fetch(`/admin/books/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (res.ok) {
      fetchBooks();
    } else {
      const data = await res.json();
      alert(data.error || 'Failed to delete');
    }
  } catch (err) {
    alert('Connection error');
  }
}