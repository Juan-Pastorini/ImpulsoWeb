// ===== RENDERIZADO DINÁMICO DE SERVICIOS =====
const gridProductos = document.getElementById('gridProductos');

function renderizarProductos() {
    if (!gridProductos) return;

    gridProductos.innerHTML = "";

    // Render all services
    if (window.PRODUCTOS) {
        window.PRODUCTOS.forEach(prod => {
            const div = document.createElement('div');
            div.classList.add('producto');
            div.innerHTML = `
              <img src="${prod.imagen}" alt="${prod.nombre}">
              <div class="producto-content">
                <h3>${prod.nombre}</h3>
                <p>${prod.descripcion}</p>
                <button class="btn-carrito" 
                        data-nombre="${prod.nombre}" 
                        data-precio="${prod.precio}" 
                        data-imagen="${prod.imagen}">
                  Me interesa
                </button>
              </div>
            `;
            gridProductos.appendChild(div);
        });
    }
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', renderizarProductos);
