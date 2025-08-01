  let index = 0;
  const slides = document.querySelectorAll('.slide');
  const total = slides.length;

  function mostrarSlide(i) {
    slides.forEach(slide => slide.classList.remove('activo'));
    slides[i].classList.add('activo');
  }

  function siguiente() {
    index = (index + 1) % total;
    mostrarSlide(index);
  }

  function anterior() {
    index = (index - 1 + total) % total;
    mostrarSlide(index);
  }

  document.querySelector('.next').addEventListener('click', siguiente);
  document.querySelector('.prev').addEventListener('click', anterior);

  // Cambio automático cada 3 segundos
  setInterval(siguiente, 3000);
  
  const botonArriba = document.querySelector('.boton-arriba');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      botonArriba.style.display = 'block';
    } else {
      botonArriba.style.display = 'none';
    }
  });