
const CONTACTO = {
  whatsapp: '5493464693002',   
  email: 'baezpamelaj@gmail.com',     
};
// ====================================

const $ = (s) => document.querySelector(s);
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menú del celular
const menu = $('#menu'), menuBtn = $('#menuBtn');
const abrirMenu = (abrir) => {
  menu.classList.toggle('abierto', abrir);
  menuBtn.setAttribute('aria-expanded', abrir);
};
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });

// Barra de progreso
addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  $('#progreso').style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
}, { passive: true });

// Aparición al hacer scroll
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));

// Efecto máquina de escribir
const frases = ['páginas web', 'tiendas online', 'sistemas de turnos', 'sistemas a medida'];
if (!sinMovimiento) {
  let f = 0, i = frases[0].length, borrando = true;
  const escribir = () => {
    i += borrando ? -1 : 1;
    $('#escribiendo').textContent = frases[f].slice(0, i);
    let espera = borrando ? 40 : 90;
    if (!borrando && i === frases[f].length) { borrando = true; espera = 1800; }
    else if (borrando && i === 0) { borrando = false; f = (f + 1) % frases.length; }
    setTimeout(escribir, espera);
  };
  setTimeout(escribir, 1800);
}

// Brillo que sigue al mouse en las tarjetas
document.querySelectorAll('.tarjeta').forEach((t) => {
  t.addEventListener('pointermove', (e) => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--x', `${e.clientX - r.left}px`);
    t.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Demo interactiva
const rubros = {
  ropa: { titulo: 'Nueva temporada', detalle: 'Envíos y retiro en el local', boton: 'Ver catálogo', items: [['Remera básica','Talles S a XL','$12.000'],['Jean recto','Talles 36 a 46','$38.000'],['Cartera urbana','3 colores','$27.000']] },
  peluqueria: { titulo: 'Reservá tu turno', detalle: 'Elegí servicio y horario', boton: 'Sacar turno', items: [['Corte','45 min','$14.000'],['Color','90 min','$35.000'],['Peinado','30 min','$11.000']] },
  hotel: { titulo: 'Tu descanso empieza acá', detalle: 'Consultá disponibilidad', boton: 'Consultar fechas', items: [['Habitación doble','Desayuno incluido','$70.000'],['Habitación triple','Desayuno incluido','$92.000'],['Cochera','Por noche','$8.000']] },
  empresas: { titulo: 'Control de horarios', detalle: 'Fichaje con geolocalización', boton: 'Marcar entrada', items: [['Ana G.','Entrada 08:02','En el lugar'],['Luis M.','Entrada 08:10','En el lugar'],['Sofía R.','Sin marcar','Pendiente']] },
  ecommerce: { titulo: 'Tu tienda online', detalle: '2 productos en el carrito', boton: 'Finalizar compra', items: [['Auriculares','1 unidad','$32.000'],['Mochila','1 unidad','$41.000'],['Total','Sin envío','$73.000']] },
  pagos: { titulo: 'Gestión de pagos', detalle: 'Cobros del mes', boton: 'Registrar pago', items: [['Cuota de marzo','M. Pérez','Pagado'],['Pedido 1042','J. López','Pendiente'],['Reserva 318','C. Díaz','Pagado']] }
};
function pintarRubro() {
  const r = rubros[$('#rubro').value];
  $('#vTitulo').textContent = r.titulo;
  $('#vDetalle').textContent = r.detalle;
  $('#vBoton').textContent = r.boton;
  $('#vItems').innerHTML = r.items.map(([nombre, info, valor]) =>
    `<li><div><b>${nombre}</b><small>${info}</small></div><span>${valor}</span></li>`).join('');
}
$('#rubro').addEventListener('change', pintarRubro);
$('#nombre').addEventListener('input', (e) => {
  $('#vNombre').textContent = e.target.value.trim() || 'Tu negocio';
});
document.querySelectorAll('.colores button').forEach((b) => {
  b.addEventListener('click', () => {
    $('#telefono').style.setProperty('--marca', b.dataset.color);
    document.querySelectorAll('.colores button').forEach((o) => o.setAttribute('aria-pressed', o === b));
  });
});
pintarRubro();

// Contacto
$('#formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!CONTACTO.whatsapp) {
    $('#aviso').textContent = 'Falta cargar el número de WhatsApp en script.js';
    return;
  }
  const texto = `Hola ideasDev, soy ${$('#cNombre').value}. ${$('#cMensaje').value}`;
    if (typeof gtag === 'function') gtag('event', 'generate_lead');
  window.open(`https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
[[CONTACTO.email, `mailto:${CONTACTO.email}`, 'Email'],
 [CONTACTO.instagram, `https://instagram.com/${CONTACTO.instagram}`, 'Instagram']]
  .filter(([dato]) => dato)
  .forEach(([, url, nombre]) => {
    const a = Object.assign(document.createElement('a'), { href: url, textContent: nombre });
    $('#enlaces').append(a);
  });
$('#anio').textContent = new Date().getFullYear();

// Red de partículas del inicio
const lienzo = $('#particulas'), ctx = lienzo.getContext('2d');
let puntos = [], ancho, alto, visible = true;
function medir() {
  ancho = lienzo.width = lienzo.offsetWidth;
  alto = lienzo.height = lienzo.offsetHeight;
  puntos = Array.from({ length: Math.min(80, Math.floor(ancho / 16)) }, () => ({
    x: Math.random() * ancho, y: Math.random() * alto,
    vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5
  }));
}
function dibujar() {
  ctx.clearRect(0, 0, ancho, alto);
  puntos.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > ancho) p.vx *= -1;
    if (p.y < 0 || p.y > alto) p.vy *= -1;
    ctx.fillStyle = '#8b5cf6';
    ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
    for (const q of puntos.slice(i + 1)) {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 130) {
        ctx.strokeStyle = `rgba(34,211,238,${(1 - d / 130) * 0.25})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
  });
  if (visible && !sinMovimiento) requestAnimationFrame(dibujar);
}
new IntersectionObserver(([e]) => {
  const antes = visible;
  visible = e.isIntersecting;
  if (visible && !antes) dibujar();
}).observe(lienzo);
addEventListener('resize', () => { if (lienzo.offsetWidth !== ancho) { medir(); if (sinMovimiento) dibujar(); } });
medir(); dibujar();
