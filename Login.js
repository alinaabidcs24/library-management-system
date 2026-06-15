const BASE_URL = 'http://127.0.0.1:8000/api';

// Helper: get auth headers
function authHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Token ${token}`,
  };
}

// ─── AUTH ──────────────────────────────────────────────────────────────────────

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  return data;
}

export async function registerUser(userData) {
  const res = await fetch(`${BASE_URL}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = Object.values(data).flat().join(' ');
    throw new Error(msg || 'Registration failed');
  }
  return data;
}

export async function logoutUser() {
  await fetch(`${BASE_URL}/logout/`, {
    method: 'POST',
    headers: authHeaders(),
  });
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export async function getProfile() {
  const res = await fetch(`${BASE_URL}/profile/`, { headers: authHeaders() });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

// ─── BOOKS ─────────────────────────────────────────────────────────────────────

export async function getBooks(search = '', genre = '') {
  let url = `${BASE_URL}/books/?search=${search}&genre=${genre}`;
  const res = await fetch(url, { headers: authHeaders() });
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

export async function getBook(id) {
  const res = await fetch(`${BASE_URL}/books/${id}/`, { headers: authHeaders() });
  if (!res.ok) throw new Error('Book not found');
  return res.json();
}

export async function createBook(bookData) {
  const res = await fetch(`${BASE_URL}/books/`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(bookData),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = Object.values(data).flat().join(' ');
    throw new Error(msg || 'Failed to add book');
  }
  return data;
}

export async function updateBook(id, bookData) {
  const res = await fetch(`${BASE_URL}/books/${id}/`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(bookData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error('Failed to update book');
  return data;
}

export async function deleteBook(id) {
  const res = await fetch(`${BASE_URL}/books/${id}/`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete book');
}

export async function getDashboardStats() {
  const res = await fetch(`${BASE_URL}/dashboard/`, { headers: authHeaders() });
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}
