let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = 0;

const contadorElemento = document.getElementById('contador');
const lista = document.getElementById('listaCarrito');

function mostrarCarrito() {
  if (!lista || !contadorElemento) return;

  lista.innerHTML = "";

  carrito.forEach((producto, index) => {
    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="img-carrito">
      <div class="cart-item-info">
        <span class="cart-item-nombre">${producto.nombre}</span>
      </div>
      <button class="btn-eliminar" onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    lista.appendChild(li);
  });

  contadorElemento.textContent = carrito.length;

  localStorage.setItem('carrito', JSON.stringify(carrito));
}

window.eliminarDelCarrito = function (index) {
  carrito.splice(index, 1);
  mostrarCarrito();
};

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', mostrarCarrito);

// Exportar para otros módulos
window.carrito = carrito;
window.mostrarCarrito = mostrarCarrito;
window.total = 0; 
