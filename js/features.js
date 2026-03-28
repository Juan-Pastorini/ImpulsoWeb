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
                <a href="https://wa.me/598098808998?text=Hola,%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(prod.nombre)}"
                   target="_blank"
                   class="btn-carrito" 
                   style="text-decoration: none; text-align: center; display: inline-flex; justify-content: center; align-items: center; gap: 0.5rem;">
                  <i class="fab fa-whatsapp" style="font-size: 1.2rem;"></i> Consultar
                </a>
              </div>
            `;
            gridProductos.appendChild(div);
        });
    }
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', renderizarProductos);
