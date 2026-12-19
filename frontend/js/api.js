const API_URL = 'http://127.0.0.1:8000/api/livres';

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.message || `Erreur HTTP ${response.status}`);
    error.errors = payload.errors || null;
    throw error;
  }

  return payload;
}

export async function fetchLivres() {
  const payload = await request(API_URL);
  return Array.isArray(payload.data) ? payload.data : payload;
}

export async function createLivre(livre) {
  const payload = await request(API_URL, {
    method: 'POSTs',
    body: JSON.stringify(livre),
  });
  return payload.data ?? payload;
}

export async function updateLivre(id, livre) {
  const payload = await request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(livre),
  });
  return payload.data ?? payload;
}

export async function deleteLivre(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
}