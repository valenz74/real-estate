document.addEventListener('DOMContentLoaded', () => {
  loadPropertyDetail();
});

async function loadPropertyDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    document.getElementById('propertyDetail').innerHTML = '<div class="empty-state"><p>ID de propiedad no proporcionado.</p></div>';
    return;
  }

  const container = document.getElementById('propertyDetail');
  container.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

  try {
    const p = await apiRequest('/properties/' + id);

    const mainImg = p.imagenes?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800';
    const thumbs = p.imagenes?.length > 1
      ? p.imagenes.slice(1).map(img => `<div style="background-image: url('${img}')" onclick="changeMainImage('${img}')"></div>`).join('')
      : '';

    container.innerHTML = `
      <div class="property-gallery">
        <div class="property-gallery-main" id="mainImage" style="background-image: url('${mainImg}')"></div>
        <div class="property-gallery-thumbs">${thumbs}</div>
      </div>

      <div class="property-info-grid">
        <div class="property-main-info">
          <h1>${p.titulo}</h1>
          <div class="price">${formatPrice(p.precio)}</div>
          <p style="color: var(--text-light); margin-bottom: 1rem;">📍 ${p.ubicacion}</p>

          <div class="property-specs">
            <div class="spec-item">
              <div class="value">${p.tipo}</div>
              <div class="label">Tipo</div>
            </div>
            <div class="spec-item">
              <div class="value">${p.habitaciones || 0}</div>
              <div class="label">Habitaciones</div>
            </div>
            <div class="spec-item">
              <div class="value">${p.banos || 0}</div>
              <div class="label">Baños</div>
            </div>
            <div class="spec-item">
              <div class="value">${p.area} m²</div>
              <div class="label">Área</div>
            </div>
            <div class="spec-item">
              <div class="value">${p.disponible ? 'Disponible' : 'Vendido'}</div>
              <div class="label">Estado</div>
            </div>
          </div>

          <h3 style="margin: 1.5rem 0 0.5rem; color: var(--primary);">Descripción</h3>
          <p style="color: var(--text-light); line-height: 1.8;">${p.descripcion}</p>

          ${p.lat && p.lng ? `
            <h3 style="margin: 1.5rem 0 0.5rem; color: var(--primary);">Ubicación</h3>
            <div id="property-map"></div>
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
            <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>
            <script>
              setTimeout(() => {
                const map = L.map('property-map').setView([${p.lat}, ${p.lng}], 14);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                  attribution: '© OpenStreetMap contributors'
                }).addTo(map);
                L.marker([${p.lat}, ${p.lng}]).addTo(map)
                  .bindPopup('${p.titulo}');
              }, 500);
            <\/script>
          ` : ''}
        </div>

        <div class="property-sidebar">
          <h3 style="margin-bottom: 1rem; color: var(--primary);">¿Interesado?</h3>
          <p style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 1.5rem;">
            Contáctanos para más información sobre esta propiedad.
          </p>
          <a href="/about.html" class="btn btn-primary" style="width:100%; margin-bottom: 0.75rem;">Contáctanos</a>
          <a href="/projects.html" class="btn btn-outline" style="width:100%;">Ver más propiedades</a>
        </div>
      </div>
    `;
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><p>Error al cargar la propiedad: ' + err.message + '</p></div>';
  }
}

function changeMainImage(src) {
  const main = document.getElementById('mainImage');
  if (main) main.style.backgroundImage = "url('" + src + "')";
}
