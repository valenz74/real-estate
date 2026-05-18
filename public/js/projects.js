let currentPage = 1;
let totalPages = 1;
let currentFilters = {};

document.addEventListener('DOMContentLoaded', () => {
  loadProjects();
  initFilters();
  initSearch();
});

async function loadProjects() {
  const container = document.getElementById('propertiesContainer');
  const loading = document.getElementById('loading');
  const pagination = document.getElementById('pagination');

  if (!container) return;

  container.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

  const params = new URLSearchParams({ page: currentPage, limit: 9 });
  if (currentFilters.tipo) params.set('tipo', currentFilters.tipo);
  if (currentFilters.precioMin) params.set('precioMin', currentFilters.precioMin);
  if (currentFilters.precioMax) params.set('precioMax', currentFilters.precioMax);
  if (currentFilters.busqueda) params.set('busqueda', currentFilters.busqueda);

  try {
    const res = await apiRequest('/properties?' + params.toString());
    totalPages = res.pages;
    renderProjects(res.data);
    renderPagination(pagination);
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><p>Error al cargar propiedades: ' + err.message + '</p></div>';
  }
}

function renderProjects(properties) {
  const container = document.getElementById('propertiesContainer');
  if (!container) return;

  if (!properties.length) {
    container.innerHTML = '<div class="empty-state"><p>No se encontraron propiedades con los filtros seleccionados.</p></div>';
    return;
  }

  container.innerHTML = properties.map(p => {
    const img = p.imagenes?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800';
    return `
      <div class="property-card">
        <div class="property-card-image" style="background-image: url('${img}')">
          <span class="property-card-badge">${getBadgeClass(p.tipo)}</span>
        </div>
        <div class="property-card-body">
          <h3>${p.titulo}</h3>
          <div class="property-card-price">${formatPrice(p.precio)}</div>
          <div class="property-card-location">📍 ${p.ubicacion}</div>
          <div class="property-card-details">
            ${p.habitaciones ? '<span>🛏️ ' + p.habitaciones + ' hab</span>' : ''}
            ${p.banos ? '<span>🚿 ' + p.banos + ' baños</span>' : ''}
            <span>📐 ${p.area} m²</span>
          </div>
          <a href="/property-detail.html?id=${p._id}" class="btn btn-primary btn-sm" style="width:100%">Ver detalles</a>
        </div>
      </div>
    `;
  }).join('');
}

function renderPagination(container) {
  if (!container) return;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '<button onclick="goToPage(' + (currentPage - 1) + ')" ' + (currentPage <= 1 ? 'disabled' : '') + '>Anterior</button>';

  for (let i = 1; i <= totalPages; i++) {
    html += '<button onclick="goToPage(' + i + ')" ' + (i === currentPage ? 'class="active"' : '') + '>' + i + '</button>';
  }

  html += '<button onclick="goToPage(' + (currentPage + 1) + ')" ' + (currentPage >= totalPages ? 'disabled' : '') + '>Siguiente</button>';

  container.innerHTML = html;
}

function goToPage(page) {
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  loadProjects();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initFilters() {
  const tipo = document.getElementById('filterTipo');
  const precioMin = document.getElementById('filterPrecioMin');
  const precioMax = document.getElementById('filterPrecioMax');

  if (!tipo) return;

  tipo.addEventListener('change', () => {
    currentFilters.tipo = tipo.value;
    currentPage = 1;
    loadProjects();
  });

  precioMin.addEventListener('change', () => {
    currentFilters.precioMin = precioMin.value;
    currentPage = 1;
    loadProjects();
  });

  precioMax.addEventListener('change', () => {
    currentFilters.precioMax = precioMax.value;
    currentPage = 1;
    loadProjects();
  });
}

function initSearch() {
  const form = document.getElementById('searchForm');
  const input = document.getElementById('searchInput');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    currentFilters.busqueda = input.value.trim();
    currentPage = 1;
    loadProjects();
  });

  const clearBtn = document.getElementById('clearSearch');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      currentFilters = {};
      currentPage = 1;
      loadProjects();
    });
  }
}
