// ===== BANNERS INTERACTIVOS =====
const poolImagenes = [
    "assets/8d6f81324c81eb182970e64ce8e2600d.jpg",
    "assets/bc58d1df3868b963f175a106190eb024.jpg",
    "assets/lindo-nino-playa_624325-3998.avif",
    "assets/bebe.png",
    "assets/bd06d7d0d5436141d9ec510f8d00dfff.jpg",
    "assets/bebu.png"
];

const banners = document.querySelectorAll('.banner-item');

banners.forEach(banner => {
    banner.addEventListener('mouseenter', () => {
        const img = banner.querySelector('img');
        let currentIndex = poolImagenes.indexOf(img.getAttribute('src'));

        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * poolImagenes.length);
        } while (nextIndex === currentIndex);

        img.style.opacity = '0.3';
        img.style.transform = 'scale(0.95)';

        setTimeout(() => {
            img.src = poolImagenes[nextIndex];
            img.style.opacity = '1';
            img.style.transform = 'scale(1.05)';
            setTimeout(() => { img.style.transform = 'scale(1)'; }, 200);
        }, 150);
    });
});

document.querySelectorAll('.banner-item img').forEach(img => {
    img.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
});


// ===== RENDERIZADO DINÁMICO, PAGINACIÓN Y BUSCADOR =====
let paginaActual = 1;
const productosPorPagina = 6;
let productosFiltrados = [...window.PRODUCTOS];

const gridProductos = document.getElementById('gridProductos');
const btnAnterior = document.getElementById('btnAnterior');
const btnSiguiente = document.getElementById('btnSiguiente');
const infoPagina = document.getElementById('infoPagina');
const paginationDiv = document.getElementById('pagination');
const searchInput = document.getElementById('searchInput');

function renderizarProductos() {
    if (!gridProductos) return;

    gridProductos.innerHTML = "";

    const inicio = (paginaActual - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;
    const productosVisibles = productosFiltrados.slice(inicio, fin);

    productosVisibles.forEach(prod => {
        const div = document.createElement('div');
        div.classList.add('producto');
        div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>${prod.descripcion}</p>
      <span class="precio">$ ${prod.precio.toLocaleString('es-UY')}</span>
      <button class="btn-carrito" 
              data-nombre="${prod.nombre}" 
              data-precio="${prod.precio}" 
              data-imagen="${prod.imagen}">
        Agregar al carrito
      </button>
    `;
        gridProductos.appendChild(div);
    });

    actualizarControlesPaginacion();
}

function actualizarControlesPaginacion() {
    const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

    if (infoPagina) infoPagina.textContent = `pag ${paginaActual}-${totalPaginas || 1}`;
    if (btnAnterior) btnAnterior.disabled = (paginaActual === 1);
    if (btnSiguiente) btnSiguiente.disabled = (paginaActual === totalPaginas || totalPaginas === 0);

    if (paginationDiv) {
        paginationDiv.style.display = productosFiltrados.length > productosPorPagina ? 'flex' : 'none';
    }
}

if (btnAnterior && btnSiguiente) {
    btnAnterior.addEventListener('click', () => {
        if (paginaActual > 1) {
            paginaActual--;
            renderizarProductos();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    btnSiguiente.addEventListener('click', () => {
        const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
        if (paginaActual < totalPaginas) {
            paginaActual++;
            renderizarProductos();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();

        productosFiltrados = window.PRODUCTOS.filter(prod =>
            prod.nombre.toLowerCase().includes(term) ||
            prod.descripcion.toLowerCase().includes(term)
        );

        paginaActual = 1;
        renderizarProductos();
    });
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', renderizarProductos);
