document.addEventListener('DOMContentLoaded', () => {
  loadDestacados();
});

async function loadDestacados() {
  const container = document.getElementById('destacadosContainer');
  if (!container) return;

  try {
    const properties = await apiRequest('/properties/destacados');

    if (!properties.length) {
      container.innerHTML = '<div class="empty-state"><p>No hay propiedades destacadas en este momento.</p></div>';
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
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><p>Error al cargar propiedades destacadas.</p></div>';
  }
}
