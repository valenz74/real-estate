document.addEventListener('DOMContentLoaded', () => {
  checkAdminAuth();
});

async function checkAdminAuth() {
  const token = getToken();
  if (!token) {
    if (!window.location.pathname.includes('login.html')) {
      window.location.href = '/admin/login.html';
    }
    return;
  }

  try {
    await apiRequest('/auth/verify');
    if (window.location.pathname.includes('login.html')) {
      window.location.href = '/admin/dashboard.html';
    }
    initAdminApp();
  } catch (err) {
    removeToken();
    if (!window.location.pathname.includes('login.html')) {
      window.location.href = '/admin/login.html';
    }
  }
}

function initAdminApp() {
  const page = document.body.dataset.page;
  if (page === 'dashboard') loadDashboard();
  else if (page === 'properties') loadAdminProperties();
  else if (page === 'property-form') initPropertyForm();
}

/* === DASHBOARD === */
async function loadDashboard() {
  const propsCount = document.getElementById('propsCount');
  const msgsCount = document.getElementById('msgsCount');
  if (propsCount) {
    try {
      const res = await apiRequest('/properties?limit=1');
      propsCount.textContent = res.total;
    } catch { propsCount.textContent = '--'; }
  }
  if (msgsCount) {
    try {
      const msgs = await apiRequest('/contact');
      msgsCount.textContent = msgs.length;
    } catch { msgsCount.textContent = '--'; }
  }
}

/* === PROPERTIES LIST === */
async function loadAdminProperties() {
  const tbody = document.getElementById('propertiesTableBody');
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem;">Cargando...</td></tr>';

  try {
    const res = await apiRequest('/properties?limit=100');
    const props = res.data;

    if (!props.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem;">No hay propiedades registradas.</td></tr>';
      return;
    }

    tbody.innerHTML = props.map(p => {
      const img = p.imagenes?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800';
      return `
        <tr>
          <td><img src="${img}" alt="${p.titulo}"></td>
          <td><strong>${p.titulo}</strong></td>
          <td>${formatPrice(p.precio)}</td>
          <td>${getBadgeClass(p.tipo)}</td>
          <td>${p.area} m²</td>
          <td><span class="status-badge ${p.disponible ? 'available' : 'sold'}">${p.disponible ? 'Disponible' : 'Vendido'}</span></td>
          <td>
            <div class="admin-actions">
              <a href="/admin/property-form.html?id=${p._id}" class="btn btn-edit btn-sm">Editar</a>
              <button class="btn btn-delete btn-sm" onclick="deleteProperty('${p._id}')">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--accent);">Error: ' + err.message + '</td></tr>';
  }
}

async function deleteProperty(id) {
  if (!confirm('¿Estás seguro de eliminar esta propiedad?')) return;

  try {
    await apiRequest('/properties/' + id, { method: 'DELETE' });
    showToast('Propiedad eliminada correctamente');
    loadAdminProperties();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* === PROPERTY FORM === */
async function initPropertyForm() {
  const form = document.getElementById('propertyForm');
  const formTitle = document.getElementById('formTitle');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const isEdit = !!id;

  if (formTitle) formTitle.textContent = isEdit ? 'Editar Propiedad' : 'Nueva Propiedad';

  const imageInput = document.getElementById('imagenes');
  const previewContainer = document.createElement('div');
  previewContainer.className = 'image-preview-container';
  if (imageInput) imageInput.parentNode.appendChild(previewContainer);

  if (imageInput) {
    imageInput.addEventListener('change', () => {
      previewContainer.innerHTML = '';
      Array.from(imageInput.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = document.createElement('img');
          img.src = e.target.result;
          img.className = 'image-preview-item';
          previewContainer.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  if (isEdit) {
    try {
      const p = await apiRequest('/properties/' + id);
      form.titulo.value = p.titulo || '';
      form.descripcion.value = p.descripcion || '';
      form.precio.value = p.precio || '';
      form.ubicacion.value = p.ubicacion || '';
      form.tipo.value = p.tipo || 'casa';
      form.habitaciones.value = p.habitaciones || 0;
      form.banos.value = p.banos || 0;
      form.area.value = p.area || '';
      form.destacado.checked = p.destacado || false;
      form.disponible.checked = p.disponible !== false;
      form.lat.value = p.lat || '';
      form.lng.value = p.lng || '';

      if (p.imagenes?.length) {
        previewContainer.innerHTML = p.imagenes.map(img =>
          '<img src="' + img + '" class="image-preview-item">'
        ).join('');
      }
    } catch (err) {
      showToast('Error al cargar propiedad: ' + err.message, 'error');
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Guardando...';
    btn.disabled = true;

    try {
      const formData = new FormData(form);
      if (imageInput?.files?.length) {
        Array.from(imageInput.files).forEach(f => formData.append('imagenes', f));
      }
      formData.delete('imagenes');

      if (imageInput?.files?.length) {
        Array.from(imageInput.files).forEach(f => formData.append('imagenes', f));
      }

      const method = isEdit ? 'PUT' : 'POST';
      const endpoint = isEdit ? '/properties/' + id : '/properties';

      await apiRequest(endpoint, {
        method,
        body: formData,
        headers: {}
      });

      showToast('Propiedad ' + (isEdit ? 'actualizada' : 'creada') + ' correctamente');
      setTimeout(() => { window.location.href = '/admin/properties.html'; }, 1500);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      btn.textContent = originalText;
      btn.disabled = false;
    }
  });
}

/* === LOGIN === */
async function handleLogin(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.email.value;
  const password = form.password.value;
  const btn = form.querySelector('button[type="submit"]');
  const errorEl = document.getElementById('loginError');

  btn.textContent = 'Ingresando...';
  btn.disabled = true;
  if (errorEl) errorEl.style.display = 'none';

  try {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    setToken(res.token);
    showToast('Inicio de sesión exitoso');
    window.location.href = '/admin/dashboard.html';
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = err.message;
      errorEl.style.display = 'block';
    }
    showToast(err.message, 'error');
  } finally {
    btn.textContent = 'Ingresar';
    btn.disabled = false;
  }
}

function handleLogout() {
  removeToken();
  window.location.href = '/admin/login.html';
}
