function abrirModal(tipo) {
  const modal = document.getElementById('modal');
  const info = document.getElementById('modal-info');
  
  let contenido = '';
  
  if (tipo === 'basico') {
    contenido = '<h2>Lavado Básico</h2><p>Incluye lavado exterior rápido con agua y shampoo especial.</p><img src="imagenes/basica.jpeg" alt="Lavado básico" style="width:100%;border-radius:10px;margin-top:10px;">';
  } else if (tipo === 'premium') {
    contenido = '<h2>Lavado Premium</h2><p>Lavado completo, encerado y limpieza detallada.</p><img src="imagenes/1.jpeg" alt="Lavado premium" style="width:100%;border-radius:10px;margin-top:10px;">';
  } else if (tipo === 'interior') {
    contenido = '<h2>Limpieza Interior</h2><p>Aspirado, limpieza de tapicería y desinfección de superficies.</p><img src="imagenes/2.jpeg" alt="Limpieza interior" style="width:100%;border-radius:10px;margin-top:10px;">';
  }
  
  info.innerHTML = contenido;
  modal.style.display = 'flex';
}

function cerrarModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'none';
}

window.onclick = function(event) {
  const modal = document.getElementById('modal');
  if (event.target === modal) {
    cerrarModal();
  }
}