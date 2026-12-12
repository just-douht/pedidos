const producto = document.querySelector('#producto');
const cantidad = document.querySelector('#cantidad');
const total = document.querySelector('#total');

// El valor de cada opcion es su precio: total = precio x cantidad
function calcularTotal() {
  total.textContent = '$' + (producto.value * cantidad.value).toFixed(2);
}

producto.addEventListener('change', calcularTotal);
cantidad.addEventListener('input', calcularTotal);

// El boton Enviar no hace nada: solo evita que la pagina se recargue
document.querySelector('#form').addEventListener('submit', e => e.preventDefault());
