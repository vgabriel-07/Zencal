// Categorías visuales del prototipo Figma (Desktop - 1)
const CATEGORIAS_ZENCAL = [
  {
    id: 'masajes',
    nombre: 'Masajes terapéuticos',
    keywords: ['masaje', 'terapeutico', 'terapéutico', 'relajante', 'descontracturante'],
    imagen: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'yoga',
    nombre: 'Yoga',
    keywords: ['yoga', 'respiracion', 'respiración', 'equilibrio'],
    imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'relajacion',
    nombre: 'Terapias de relajación',
    keywords: ['relajacion', 'relajación', 'terapia', 'piedras', 'calma'],
    imagen: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'spa',
    nombre: 'Spa',
    keywords: ['spa', 'facial', 'hidroterapia', 'wellness'],
    imagen: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'pilates',
    nombre: 'Pilates',
    keywords: ['pilates', 'reformer', 'postura', 'movilidad'],
    imagen: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80'
  }
];

// Empresas / Centros disponibles alineados al prototipo Figma (Desktop - 7)
const EMPRESAS_ZENCAL = [
  {
    id: 'centro-wellness',
    nombre: 'Centro Wellness',
    distrito: 'Miraflores, Lima',
    direccion: 'Av. Larco 450, Miraflores, Lima',
    servicio: 'Masaje Relajante Descontracturante',
    categoriaId: 'masajes',
    precio: 80,
    duracionMin: 60,
    rating: '4.8',
    imagen: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'relax-spa-premium',
    nombre: 'Relax Spa Premium',
    distrito: 'San Isidro, Lima',
    direccion: 'Calle Los Pinos 210, San Isidro, Lima',
    servicio: 'Terapia de Relajación y Spa',
    categoriaId: 'relajacion',
    precio: 55,
    duracionMin: 45,
    rating: '4.6',
    imagen: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'zen-balance',
    nombre: 'Zen & Balance',
    distrito: 'Barranco, Lima',
    direccion: 'Av. Pedro de Osma 320, Barranco, Lima',
    servicio: 'Clase de Yoga Integral',
    categoriaId: 'yoga',
    precio: 60,
    duracionMin: 50,
    rating: '3.8',
    imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'haniel',
    nombre: 'Haniel',
    distrito: 'Surco, Lima',
    direccion: 'Av. Caminos del Inca 780, Santiago de Surco, Lima',
    servicio: 'Sesión de Pilates Reformer',
    categoriaId: 'pilates',
    precio: 50,
    duracionMin: 50,
    rating: '4.2',
    imagen: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'yao-ling-spa',
    nombre: 'Yao Ling Spa',
    distrito: 'Magdalena, Lima',
    direccion: 'Jr. Leoncio Prado 540, Magdalena del Mar, Lima',
    servicio: 'Circuito Spa y Relajación',
    categoriaId: 'spa',
    precio: 60,
    duracionMin: 60,
    rating: '3.9',
    imagen: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80'
  }
];

const HORARIOS_DISPONIBLES = [
  { valor: '09:00', etiqueta: '09:00 AM' },
  { valor: '11:00', etiqueta: '11:00 AM' },
  { valor: '13:00', etiqueta: '01:00 PM' },
  { valor: '15:00', etiqueta: '03:00 PM' },
  { valor: '16:00', etiqueta: '04:00 PM' },
  { valor: '18:00', etiqueta: '06:00 PM' }
];

const STORAGE_KEY = 'zencal_reservas_v1';

function obtenerFechaManana() {
  const hoy = new Date();
  hoy.setDate(hoy.getDate() + 1);
  return hoy.toISOString().split('T')[0];
}

function obtenerReservas() {
  const guardadas = localStorage.getItem(STORAGE_KEY);
  if (guardadas) {
    return JSON.parse(guardadas);
  }
  const inicial = [
    {
      id: 'ZC-1001',
      nombreServicio: 'Masaje Relajante Descontracturante',
      sede: 'Centro Wellness — Miraflores, Lima',
      direccion: 'Av. Larco 450, Miraflores, Lima',
      duracionMin: 60,
      precio: 80,
      fecha: obtenerFechaManana(),
      hora: '16:00',
      cliente: 'Fabiola Blanco Davila',
      email: 'fblanco@gmail.com',
      estado: 'Confirmada'
    }
  ];
  guardarReservas(inicial);
  return inicial;
}

function guardarReservas(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  actualizarContadorNavbar();
}

function actualizarContadorNavbar() {
  const badges = document.querySelectorAll('#badge-reservas');
  const activas = obtenerReservas().filter(r => r.estado === 'Confirmada').length;
  badges.forEach(b => (b.textContent = activas));
}

function formatearFechaLegible(fechaISO, hora24) {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  const fechaObj = new Date(anio, mes - 1, dia);
  const opciones = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const textoFecha = fechaObj.toLocaleDateString('es-PE', opciones);
  const [h, m] = hora24.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${textoFecha.charAt(0).toUpperCase() + textoFecha.slice(1)} — ${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

function generarUrlGoogleCalendar(reserva) {
  const [anio, mes, dia] = reserva.fecha.split('-').map(Number);
  const [hora, min] = reserva.hora.split(':').map(Number);

  const inicio = new Date(anio, mes - 1, dia, hora, min);
  const fin = new Date(inicio.getTime() + reserva.duracionMin * 60000);

  const pad = n => String(n).padStart(2, '0');
  const formatGCal = d =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `ZenCal: ${reserva.nombreServicio}`,
    dates: `${formatGCal(inicio)}/${formatGCal(fin)}`,
    details: `Reserva ${reserva.id} confirmada en ZenCal.\nCentro: ${reserva.sede}\nCliente: ${reserva.cliente}\nPrecio: S/ ${reserva.precio}`,
    location: reserva.direccion
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function inicializarInicio() {
  const gridCategorias = document.getElementById('grid-categorias');
  const listaEmpresas = document.getElementById('lista-empresas');
  if (!gridCategorias || !listaEmpresas) return;

  let categoriaActiva = null;
  let terminoBusqueda = '';
  let empresaSeleccionada = null;

  function renderizarCategorias() {
    gridCategorias.innerHTML = CATEGORIAS_ZENCAL.map(
      cat => `
      <button
        type="button"
        class="categoria-card ${categoriaActiva === cat.id ? 'active' : ''}"
        data-categoria="${cat.id}"
      >
        <div class="categoria-img-wrap">
          <img src="${cat.imagen}" alt="${cat.nombre}" loading="lazy">
        </div>
        <div class="categoria-titulo">${cat.nombre}</div>
      </button>
    `
    ).join('');

    gridCategorias.querySelectorAll('.categoria-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-categoria');
        categoriaActiva = categoriaActiva === id ? null : id;
        renderizarCategorias();
        renderizarEmpresas();
        document.getElementById('empresas-disponibles').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderizarEmpresas() {
    const query = terminoBusqueda.trim().toLowerCase();

    const filtradas = EMPRESAS_ZENCAL.filter(emp => {
      const coincideCat = !categoriaActiva || emp.categoriaId === categoriaActiva;
      const coincideTexto =
        !query ||
        emp.nombre.toLowerCase().includes(query) ||
        emp.distrito.toLowerCase().includes(query) ||
        emp.servicio.toLowerCase().includes(query);
      return coincideCat && coincideTexto;
    });

    const catObj = CATEGORIAS_ZENCAL.find(c => c.id === categoriaActiva);
    document.getElementById('subtitulo-empresas').textContent = catObj
      ? `Mostrando opciones para "${catObj.nombre}". Elige el centro que prefieras.`
      : 'Elige el centro o especialista disponible según distrito, precio y calificación.';

    if (filtradas[0]) {
      document.getElementById('imagen-empresa-destacada').src = filtradas[0].imagen;
    }

    document.getElementById('contador-empresas').textContent =
      `${filtradas.length} ${filtradas.length === 1 ? 'opción' : 'opciones'}`;

    if (filtradas.length === 0) {
      listaEmpresas.innerHTML = `
        <div class="empresa-item-card">
          <div class="empresa-meta">
            <h3>No encontramos centros con ese filtro</h3>
            <p class="empresa-distrito">Prueba buscando otro servicio o limpia el filtro.</p>
          </div>
        </div>
      `;
      return;
    }

    listaEmpresas.innerHTML = filtradas
      .map(
        emp => `
        <article class="empresa-item-card">
          <div class="empresa-meta">
            <h3>${emp.nombre}</h3>
            <p class="empresa-distrito">${emp.distrito} • ${emp.servicio}</p>
            <p class="empresa-precio">S/ ${emp.precio}</p>
          </div>
          <div class="empresa-right-col">
            <span class="empresa-rating">★ ${emp.rating}</span>
            <button type="button" class="btn-primary btn-reservar-empresa" data-empresa="${emp.id}">
              Reservar Cita
            </button>
          </div>
        </article>
      `
      )
      .join('');

    listaEmpresas.querySelectorAll('.btn-reservar-empresa').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-empresa');
        abrirModalReserva(id);
      });
    });
  }

  // Buscador en vivo
  document.getElementById('buscador-servicios').addEventListener('input', e => {
    terminoBusqueda = e.target.value;
    const texto = terminoBusqueda.toLowerCase();
    const catCoincidente = CATEGORIAS_ZENCAL.find(cat =>
      cat.keywords.some(k => texto.includes(k))
    );
    categoriaActiva = catCoincidente ? catCoincidente.id : null;
    renderizarCategorias();
    renderizarEmpresas();
  });

  document.getElementById('btn-mostrar-todos').addEventListener('click', () => {
    categoriaActiva = null;
    terminoBusqueda = '';
    document.getElementById('buscador-servicios').value = '';
    renderizarCategorias();
    renderizarEmpresas();
  });

  // Botón "Más información →" en ZenCal para los negocios
  document.getElementById('btn-mas-info-negocios').addEventListener('click', () => {
    const extra = document.getElementById('info-negocios-expandida');
    extra.hidden = !extra.hidden;
  });

  // Modal de reserva con chips de horario
  const modal = document.getElementById('modal-reserva');
  const form = document.getElementById('form-reserva');
  const boxConfirmacion = document.getElementById('reserva-confirmada-box');
  const inputFecha = document.getElementById('reserva-fecha');
  const selectHora = document.getElementById('reserva-hora');
  const chipsHorarios = document.getElementById('chips-horarios');

  function renderizarChipsHorarios(horaSeleccionada = '16:00') {
    selectHora.value = horaSeleccionada;
    chipsHorarios.innerHTML = HORARIOS_DISPONIBLES.map(
      h => `
      <button
        type="button"
        class="hora-chip ${h.valor === horaSeleccionada ? 'selected' : ''}"
        data-hora="${h.valor}"
      >
        ${h.etiqueta}
      </button>
    `
    ).join('');

    chipsHorarios.querySelectorAll('.hora-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-hora');
        renderizarChipsHorarios(val);
      });
    });
  }

  function abrirModalReserva(empresaId) {
    empresaSeleccionada = EMPRESAS_ZENCAL.find(e => e.id === empresaId);
    if (!empresaSeleccionada) return;

    document.getElementById('modal-servicio-nombre').textContent =
      `${empresaSeleccionada.nombre} — ${empresaSeleccionada.servicio}`;
    document.getElementById('modal-servicio-detalle').textContent =
      `${empresaSeleccionada.distrito} • ${empresaSeleccionada.duracionMin} min • S/ ${empresaSeleccionada.precio}`;

    inputFecha.min = new Date().toISOString().split('T')[0];
    inputFecha.value = obtenerFechaManana();
    renderizarChipsHorarios('16:00');

    form.style.display = 'flex';
    boxConfirmacion.style.display = 'none';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function cerrarModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('cerrar-modal').addEventListener('click', cerrarModal);
  document.getElementById('cancelar-modal').addEventListener('click', cerrarModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) cerrarModal();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!empresaSeleccionada) return;

    const fecha = inputFecha.value;
    const hora = selectHora.value;
    const cliente = document.getElementById('reserva-nombre').value.trim();
    const email = document.getElementById('reserva-email').value.trim();

    const nuevaReserva = {
      id: 'ZC-' + Math.floor(1000 + Math.random() * 9000),
      nombreServicio: empresaSeleccionada.servicio,
      sede: `${empresaSeleccionada.nombre} — ${empresaSeleccionada.distrito}`,
      direccion: empresaSeleccionada.direccion,
      duracionMin: empresaSeleccionada.duracionMin,
      precio: empresaSeleccionada.precio,
      fecha,
      hora,
      cliente,
      email,
      estado: 'Confirmada'
    };

    const reservas = obtenerReservas();
    reservas.unshift(nuevaReserva);
    guardarReservas(reservas);

    form.style.display = 'none';
    boxConfirmacion.style.display = 'block';
    document.getElementById('confirmacion-texto').innerHTML = `
      Código: <strong>${nuevaReserva.id}</strong><br>
      <strong>${nuevaReserva.sede}</strong><br>
      ${nuevaReserva.nombreServicio}<br>
      ${formatearFechaLegible(fecha, hora)}
    `;
    document.getElementById('btn-google-calendar').href = generarUrlGoogleCalendar(nuevaReserva);
  });

  renderizarCategorias();
  renderizarEmpresas();
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarContadorNavbar();
  inicializarInicio();
});
