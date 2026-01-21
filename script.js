let carrito = [];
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
}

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

/* cerrar al hacer click afuera */
window.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
  }
  if (e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
});





// ===== BUSCADOR DE PRODUCTOS =====
const searchInput = document.getElementById('searchInput');
const productosCartas = document.querySelectorAll('.producto');

searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase().trim();

  productosCartas.forEach(carta => {
    const nombre = carta.querySelector('h3').textContent.toLowerCase();
    const descripcion = carta.querySelector('p').textContent.toLowerCase();

    if (nombre.includes(term) || descripcion.includes(term)) {
      carta.style.display = 'flex';
    } else {
      carta.style.display = 'none';
    }
  });
});


// ===== MENÚ HAMBURGUESA =====
const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("activo");
});
