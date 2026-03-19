const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const vaciarBtn = document.getElementById('vaciarCarrito');

// Checkout (Request Form)
const btnFinalizar = document.getElementById('btnFinalizar');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

// About
const btnSobreImpulsoWeb = document.getElementById('btnSobreImpulsoWeb');
const aboutModal = document.getElementById('aboutModal');
const closeAbout = document.getElementById('closeAbout');

// Menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

/* --- Lógica de Eventos --- */

// Abrir / Cerrar Solicitud
if (cartBtn) cartBtn.addEventListener("click", () => cartModal.style.display = "block");
if (closeCart) closeCart.addEventListener("click", () => cartModal.style.display = "none");

// Limpiar Selección
if (vaciarBtn) {
    vaciarBtn.addEventListener('click', () => {
        window.carrito = [];
        localStorage.removeItem('carrito');
        window.mostrarCarrito();
        cartModal.style.display = "none";
    });
}

// Delegación para agregar servicios
document.addEventListener('click', (e) => {
    const target = e.target.closest('.btn-carrito');
    if (target) {
        const nombre = target.dataset.nombre;
        const imagen = target.dataset.imagen;

        if (!nombre) return;

        // Check if already in list
        const exists = window.carrito.some(item => item.nombre === nombre);
        if (!exists) {
            window.carrito.push({ nombre, precio: 0, imagen });
            window.mostrarCarrito();
        }
        cartModal.style.display = "block";
    }
});

// Checkout logic (Service Inquiry)
if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
        if (window.carrito.length === 0) {
            alert("No has seleccionado ningún servicio aún.");
            return;
        }
        cartModal.style.display = "none";
        checkoutModal.style.display = "block";
    });
}

if (closeCheckout) closeCheckout.addEventListener('click', () => checkoutModal.style.display = "none");

// FormSubmit Inquiry
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const detallesPedido = window.carrito.map(prod => `• ${prod.nombre}`).join('\n');
        const mensajeFinal = `Interés en los siguientes servicios:\n${detallesPedido}`;

        document.getElementById('pedidoInput').value = mensajeFinal;
        const formData = new FormData(checkoutForm);

        fetch("https://formsubmit.co/ajax/juanpastorini07@gmail.com", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(formData))
        })
            .then(response => {
                if (response.ok) {
                    alert("¡Gracias por tu interés! Hemos recibido tu solicitud y nos pondremos en contacto contigo a la brevedad.");
                    window.carrito = [];
                    localStorage.removeItem('carrito');
                    window.mostrarCarrito();
                    checkoutModal.style.display = "none";
                    checkoutForm.reset();
                } else {
                    alert("Hubo un error al enviar la solicitud. Por favor, intenta por WhatsApp.");
                }
            })
            .catch(error => {
                console.error("Error:", error);
                alert("Error de conexión. Por favor, intenta nuevamente.");
            });
    });
}

// About Modal
if (btnSobreImpulsoWeb) {
    btnSobreImpulsoWeb.addEventListener('click', (e) => {
        e.preventDefault();
        aboutModal.style.display = "block";
    });
}
if (closeAbout) closeAbout.addEventListener('click', () => aboutModal.style.display = "none");

// Cerrar al hacer clic afuera
window.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.style.display = "none";
    if (e.target === checkoutModal) checkoutModal.style.display = "none";
    if (e.target === aboutModal) aboutModal.style.display = "none";
});
