const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const vaciarBtn = document.getElementById('vaciarCarrito');
const seguirBtn = document.getElementById('seguirComprando');
const botonesAgregar = document.querySelectorAll('.btn-carrito');

// Checkout
const btnFinalizar = document.getElementById('btnFinalizar');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

// About
const btnSobreOlita = document.getElementById('btnSobreOlita');
const aboutModal = document.getElementById('aboutModal');
const closeAbout = document.getElementById('closeAbout');

// Menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

/* --- Lógica de Eventos --- */

// Abrir / Cerrar Carrito
if (cartBtn) cartBtn.addEventListener("click", () => cartModal.style.display = "block");
if (closeCart) closeCart.addEventListener("click", () => cartModal.style.display = "none");
if (seguirBtn) seguirBtn.addEventListener('click', () => cartModal.style.display = "none");

// Vaciar Carrito
if (vaciarBtn) {
    vaciarBtn.addEventListener('click', () => {
        window.carrito = [];
        localStorage.removeItem('carrito');
        window.mostrarCarrito();
        cartModal.style.display = "none";
    });
}

// Agregar productos
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', (e) => {
        const target = e.target.closest('.btn-carrito');
        const nombre = target.dataset.nombre;
        const precio = Number(target.dataset.precio || 0);
        const imagen = target.dataset.imagen;

        if (!nombre) return;

        window.carrito.push({ nombre, precio, imagen });
        window.mostrarCarrito();
        cartModal.style.display = "block";
    });
});

// Checkout logic
if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
        if (window.carrito.length === 0) {
            alert("El carrito está vacío");
            return;
        }
        cartModal.style.display = "none";
        checkoutModal.style.display = "block";
    });
}

if (closeCheckout) closeCheckout.addEventListener('click', () => checkoutModal.style.display = "none");

// FormSubmit Checkout
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const detallesPedido = window.carrito.map(prod => `• ${prod.nombre} - $${prod.precio}`).join('\n');
        const totalPedido = `Total: $${total.toLocaleString('es-UY')}`;
        const mensajeFinal = `${detallesPedido}\n\n${totalPedido}`;

        document.getElementById('pedidoInput').value = mensajeFinal;
        const formData = new FormData(checkoutForm);

        fetch("https://formsubmit.co/ajax/juanpastorini07@gmail.com", {
            method: "POST",
            body: formData
        })
            .then(response => {
                if (response.ok) {
                    alert("¡Recibimos tu pedido! Te llegará un correo de confirmación. Nos contactaremos pronto.");
                    window.carrito = [];
                    localStorage.removeItem('carrito');
                    window.mostrarCarrito();
                    checkoutModal.style.display = "none";
                    checkoutForm.reset();
                } else {
                    alert("Hubo un error al enviar el pedido.");
                }
            })
            .catch(error => {
                console.error("Error:", error);
                alert("Hubo un error de conexión.");
            });
    });
}

// About Modal
if (btnSobreOlita) {
    btnSobreOlita.addEventListener('click', (e) => {
        e.preventDefault();
        aboutModal.style.display = "block";
        if (menu) menu.classList.remove("activo");
    });
}
if (closeAbout) closeAbout.addEventListener('click', () => aboutModal.style.display = "none");

// Menu Hamburguesa
if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => menu.classList.toggle("activo"));
}

// Cerrar al hacer clic afuera
window.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.style.display = "none";
    if (e.target === checkoutModal) checkoutModal.style.display = "none";
    if (e.target === aboutModal) aboutModal.style.display = "none";
});
