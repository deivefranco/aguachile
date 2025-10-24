const imagen = document.getElementById('imagen');
const panel = document.getElementById('panel');
const cerrar = document.getElementById('cerrar');

imagen.addEventListener('click', mostrarReceta);
cerrar.addEventListener('click', cerrarReceta);

function mostrarReceta() {
  panel.style.display = 'block';
}

function cerrarReceta() {
  panel.style.display = 'none';
}
