let carrito = [];
let total = 0;

const botones = document.querySelectorAll('.btn-carrito');
const contadorElemento = document.getElementById('contador');
const lista = document.getElementById('listaCarrito');
const totalElemento = document.getElementById('totalCarrito');
const cartBtn = document.getElementById('cartBtn');

/* mostrar carrito */
function mostrarCarrito() {
  lista.innerHTML = "";

  carrito.forEach(producto => {
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} - $${producto.precio}`;
    lista.appendChild(li);
  });

  totalElemento.textContent = total;
}

/* agregar productos */
botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);

    carrito.push({ nombre, precio });
    total += precio;

    contadorElemento.textContent = carrito.length;
    mostrarCarrito();
  });
});

/* abrir / cerrar carrito */
cartBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cartBtn.classList.toggle("activo");
});

/* cerrar al hacer click afuera */
document.addEventListener("click", () => {
  cartBtn.classList.remove("activo");
});




// ===== MENÚ HAMBURGUESA =====
const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("activo");
});
