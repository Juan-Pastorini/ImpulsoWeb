let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = 0;

const botones = document.querySelectorAll('.btn-carrito');
const contadorElemento = document.getElementById('contador');
const lista = document.getElementById('listaCarrito');
const totalElemento = document.getElementById('totalCarrito');
const cartBtn = document.getElementById('cartBtn');

const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const vaciarBtn = document.getElementById('vaciarCarrito');
const seguirBtn = document.getElementById('seguirComprando');

// Checkout modal elements
const btnFinalizar = document.getElementById('btnFinalizar');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

/* abrir checkout */
btnFinalizar.addEventListener('click', () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
  }
  cartModal.style.display = "none"; // Cerrar carrito
  checkoutModal.style.display = "block"; // Abrir checkout
});

/* cerrar checkout */
closeCheckout.addEventListener('click', () => {
  checkoutModal.style.display = "none";
});

/* enviar pedido */
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // 1. Preparar los datos del carrito
  const detallesPedido = carrito.map(prod => `• ${prod.nombre} - $${prod.precio}`).join('\n');
  const totalPedido = `Total: $${total.toLocaleString('es-UY')}`;
  const mensajeFinal = `${detallesPedido}\n\n${totalPedido}`;

  // 2. Asignar al input oculto
  document.getElementById('pedidoInput').value = mensajeFinal;

  // 3. Enviar datos con Fetch (AJAX) para no redirigir
  const formData = new FormData(checkoutForm);

  fetch("https://formsubmit.co/ajax/juanpastorini07@gmail.com", {
    method: "POST",
    body: formData
  })
    .then(response => {
      if (response.ok) {
        alert("¡Recibimos tu pedido! Te llegará un correo de confirmación. Nos contactaremos pronto.");
        carrito = [];
        mostrarCarrito();
        checkoutModal.style.display = "none";
        checkoutForm.reset(); // Limpiar formulario
      } else {
        alert("Hubo un error al enviar el pedido. Por favor intenta nuevamente.");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Hubo un error de conexión.");
    });
});

/* cerrar al hacer clic en seguir comprando */
seguirBtn.addEventListener('click', () => {
  cartModal.style.display = "none";
});

/* mostrar carrito */
function mostrarCarrito() {
  lista.innerHTML = "";
  let subtotal = 0;

  carrito.forEach((producto, index) => {
    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="img-carrito">
      <div class="cart-item-info">
        <span class="cart-item-nombre">${producto.nombre}</span>
        <span class="cart-item-precio">$${producto.precio.toLocaleString('es-UY')}</span>
      </div>
      <button class="btn-eliminar" onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    lista.appendChild(li);
    subtotal += producto.precio;
  });

  // Actualizamos el total global y el elemento en el DOM
  total = subtotal;
  totalElemento.textContent = total.toLocaleString('es-UY');
  contadorElemento.textContent = carrito.length;

  // Guardar en localStorage cada vez que se muestra/actualiza
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Mostrar el carrito al cargar por si hay algo guardado
mostrarCarrito();

/* eliminar producto */
window.eliminarDelCarrito = function (index) {
  carrito.splice(index, 1);
  mostrarCarrito();
};

/* vaciar carrito */
vaciarBtn.addEventListener('click', () => {
  carrito = [];
  mostrarCarrito();
  cartModal.style.display = "none";
});

/* agregar productos */
botones.forEach(boton => {
  boton.addEventListener('click', (e) => {
    // Usamos closest por si hay elementos hijos dentro del botón
    const target = e.target.closest('.btn-carrito');
    const nombre = target.dataset.nombre;
    const precio = Number(target.dataset.precio || 0);
    const imagen = target.dataset.imagen;

    if (!nombre) return;

    carrito.push({ nombre, precio, imagen });
    mostrarCarrito();

    // Abrir carrito al agregar
    cartModal.style.display = "block";
  });
});

/* abrir / cerrar carrito */
cartBtn.addEventListener("click", () => {
  cartModal.style.display = "block";
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

// About Modal Elements
const btnSobreOlita = document.getElementById('btnSobreOlita');
const aboutModal = document.getElementById('aboutModal');
const closeAbout = document.getElementById('closeAbout');

/* abrir modal sobre olita */
if (btnSobreOlita) {
  btnSobreOlita.addEventListener('click', (e) => {
    e.preventDefault();
    aboutModal.style.display = "block";
    menu.classList.remove("activo"); // Cerrar menú hamburguesa al abrir modal
  });
}

/* cerrar modal sobre olita */
if (closeAbout) {
  closeAbout.addEventListener('click', () => {
    aboutModal.style.display = "none";
  });
}

/* cerrar al hacer click afuera */
window.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
  }
  if (e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
  if (e.target === aboutModal) {
    aboutModal.style.display = "none";
  }
});





// ===== BANNERS INTERACTIVOS (EFECTO HOVER PROPAGANDA) =====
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

    // Elegir la siguiente imagen de forma aleatoria para que siempre cambie
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * poolImagenes.length);
    } while (nextIndex === currentIndex);

    // Efecto de propaganda: Flash de opacidad y zoom rápido
    img.style.opacity = '0.3';
    img.style.transform = 'scale(0.95)';

    setTimeout(() => {
      img.src = poolImagenes[nextIndex];
      img.style.opacity = '1';
      img.style.transform = 'scale(1.05)';

      // Suavizar al tamaño final
      setTimeout(() => {
        img.style.transform = 'scale(1)';
      }, 200);
    }, 150);
  });
});

// Configurar transiciones iniciales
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
const totalPaginas = Math.ceil(todasLasCartas.length / productosPorPagina);
const paginationDiv = document.getElementById('pagination');

function aplicarPaginacion() {
  const inicio = (paginaActual - 1) * productosPorPagina;
  const fin = inicio + productosPorPagina;

  todasLasCartas.forEach((carta, index) => {
    if (index >= inicio && index < fin) {
      carta.style.display = 'flex';
    } else {
      carta.style.display = 'none';
    }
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
    if (paginaActual < totalPaginas) {
      paginaActual++;
      aplicarPaginacion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

// Inicializar paginación al cargar
aplicarPaginacion();


// ===== BUSCADOR DE PRODUCTOS =====
const searchInput = document.getElementById('searchInput');

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();

    if (term === "") {
      // Si el buscador está vacío, volvemos a la paginación
      if (paginationDiv) paginationDiv.style.display = 'flex';
      aplicarPaginacion();
    } else {
      // Si hay búsqueda, ocultamos la paginación y mostramos TODOS los resultados coincidentes
      if (paginationDiv) paginationDiv.style.display = 'none';
      todasLasCartas.forEach(carta => {
        const nombre = carta.querySelector('h3').textContent.toLowerCase();
        const descripcion = carta.querySelector('p').textContent.toLowerCase();

        if (nombre.includes(term) || descripcion.includes(term)) {
          carta.style.display = 'flex';
        } else {
          carta.style.display = 'none';
        }
      });
    }
  });
}


// ===== MENÚ HAMBURGUESA =====
const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("activo");
  });
}
