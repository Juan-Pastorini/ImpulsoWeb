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


// ===== PAGINACIÓN =====
let paginaActual = 1;
const productosPorPagina = 5;
const todasLasCartas = Array.from(document.querySelectorAll('.producto'));
const btnAnterior = document.getElementById('btnAnterior');
const btnSiguiente = document.getElementById('btnSiguiente');
const infoPagina = document.getElementById('infoPagina');
const paginationDiv = document.getElementById('pagination');

function aplicarPaginacion() {
    if (!todasLasCartas.length) return;
    const totalPaginas = Math.ceil(todasLasCartas.length / productosPorPagina);
    const inicio = (paginaActual - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;

    todasLasCartas.forEach((carta, index) => {
        carta.style.display = (index >= inicio && index < fin) ? 'flex' : 'none';
    });

    if (infoPagina) infoPagina.textContent = `pag ${paginaActual}-${totalPaginas}`;
    if (btnAnterior) btnAnterior.disabled = (paginaActual === 1);
    if (btnSiguiente) btnSiguiente.disabled = (paginaActual === totalPaginas);
}

if (btnAnterior && btnSiguiente) {
    btnAnterior.addEventListener('click', () => {
        if (paginaActual > 1) {
            paginaActual--;
            aplicarPaginacion();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    btnSiguiente.addEventListener('click', () => {
        const totalPaginas = Math.ceil(todasLasCartas.length / productosPorPagina);
        if (paginaActual < totalPaginas) {
            paginaActual++;
            aplicarPaginacion();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// Inicializar paginación
aplicarPaginacion();


// ===== BUSCADOR =====
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();

        if (term === "") {
            if (paginationDiv) paginationDiv.style.display = 'flex';
            aplicarPaginacion();
        } else {
            if (paginationDiv) paginationDiv.style.display = 'none';
            todasLasCartas.forEach(carta => {
                const nombre = carta.querySelector('h3').textContent.toLowerCase();
                const descripcion = carta.querySelector('p').textContent.toLowerCase();
                carta.style.display = (nombre.includes(term) || descripcion.includes(term)) ? 'flex' : 'none';
            });
        }
    });
}
