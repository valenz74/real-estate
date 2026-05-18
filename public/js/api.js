const isDev = window.location.hostname === 'localhost' && window.location.port !== '5000';
const API_BASE = isDev ? 'http://localhost:5000/api' : window.location.origin + '/api';

function getToken() {
  return localStorage.getItem('adminToken');
}

function setToken(token) {
  localStorage.setItem('adminToken', token);
}

function removeToken() {
  localStorage.removeItem('adminToken');
}

function isLoggedIn() {
  return !!getToken();
}

async function apiRequest(endpoint, options = {}) {
  const url = API_BASE + endpoint;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  };

  const token = getToken();
  if (token) {
    config.headers['Authorization'] = 'Bearer ' + token;
  }

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  if (config.body instanceof FormData) {
    delete config.headers['Content-Type'];
  }

  try {
    const res = await fetch(url, config);
    const data = await res.json();

    if (!res.ok) {
      if (res.status === 401) {
        removeToken();
        if (window.location.pathname.includes('/admin/')) {
          window.location.href = '/admin/login.html';
        }
      }
      throw new Error(data.msg || data.errors?.[0]?.msg || 'Error en la solicitud');
    }

    return data;
  } catch (err) {
    throw err;
  }
}

function formatPrice(price) {
  return '$' + Number(price).toLocaleString('es-MX');
}

function getBadgeClass(tipo) {
  const map = {
    casa: 'Casa',
    departamento: 'Departamento',
    terreno: 'Terreno',
    local: 'Local',
    oficina: 'Oficina',
    otro: 'Otro'
  };
  return map[tipo] || tipo;
}

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 4000);
}
