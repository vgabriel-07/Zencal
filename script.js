// Catálogo base de servicios de ZenCal
const SERVICIOS_ZENCAL = [
  {
    id: 'masaje-relajante',
    nombre: 'Masaje Relajante Descontracturante',
    sede: 'Miraflores',
    direccion: 'Av. Larco 450, Miraflores, Lima',
    duracionMin: 60,
    precio: 80,
    categoria: 'Masajes'
  },
  {
    id: 'clase-yoga',
    nombre: 'Clase de Yoga Integral',
    sede: 'San Isidro',
    direccion: 'Calle Los Pinos 210, San Isidro, Lima',
    duracionMin: 45,
    precio: 50,
    categoria: 'Yoga'
  },
  {
    id: 'terapia-piedras',
    nombre: 'Terapia con Piedras Calientes',
    sede: 'Miraflores',
    direccion: 'Av. Larco 450, Miraflores, Lima',
    duracionMin: 75,
    precio: 110,
    categoria: 'Spa'
  },
  {
    id: 'pilates-reformer',
    nombre: 'Sesión de Pilates Reformer',
    sede: 'San Isidro',
    direccion: 'Calle Los Pinos 210, San Isidro, Lima',
    duracionMin: 50,
    precio: 65,
    categoria: 'Pilates'
  }
];

const STORAGE_KEY = 'zencal_reservas_v1';

// Obtener reservas desde localStorage (con una cita inicial de ejemplo la primera vez)
function obtenerReservas() {
  const guardadas = localStorage.getItem(STORAGE_KEY);
  if (guardadas) {
    return JSON.parse(guardadas);
  }
  const inicial = [
    {
      id: 'ZC-1001',
      servicioId: 'masaje-relajante',
      nombreServicio: 'Masaje Relajante Descontracturante',
      sede: 'Miraflores',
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

function obtenerFechaManana() {
  const hoy = new Date();
  hoy.setDate(hoy.getDate() + 1);
  return hoy.toISOString().split('T')[0];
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

// Genera el enlace real y dinámico para Google Calendar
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
    details: `Reserva ${reserva.id} confirmada en ZenCal.\nCliente: ${reserva.cliente}\nSede: ${reserva.sede}\nPrecio: S/ ${reserva.precio}`,
    location: reserva.direccion
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function actualizarContadorNavbar() {
  const badges = document.querySelectorAll('#badge-reservas');
  const activas = obtenerReservas().filter(r => r.estado === 'Confirmada').length;
  badges.forEach(b => (b.textContent = activas));
}

// ==========================================
// LÓGICA DE INICIO (index.html)
// ==========================================
function inicializarInicio() {
  const contenedorServicios = document.getElementById('lista-servicios');
  if (!contenedorServicios) return;

  let filtroActual = 'Todas';
  let servicioSeleccionado = null;

  function renderizarServicios() {
    const filtrados =
      filtroActual === 'Todas'
        ? SERVICIOS_ZENCAL
        : SERVICIOS_ZENCAL.filter(s => s.sede === filtroActual);

    contenedorServicios.innerHTML = filtrados
      .map(
        s => `
        <article class="card">
          <div class="card-info">
            <span class="tag-categoria">${s.categoria}</span>
            <h3>${s.nombre}</h3>
            <p><strong>Sede:</strong> ${s.sede} (${s.direccion})</p>
            <p><strong>Duración:</strong> ${s.duracionMin} min | <strong>Precio:</strong> S/ ${s.precio}</p>
            <span class="badge confirmada">Disponible hoy</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-primary btn-abrir-reserva" data-id="${s.id}">
              Reservar Cita
            </button>
          </div>
        </article>
      `
      )
      .join('');

    document.querySelectorAll('.btn-abrir-reserva').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        abrirModalReserva(id);
      });
    });
  }

  // Botones de filtro por sede
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filtroActual = btn.getAttribute('data-filtro');
      renderizarServicios();
    });
  });

  // Botones dentro de las tarjetas de Sedes
  document.querySelectorAll('.btn-filtrar-sede').forEach(btn => {
    btn.addEventListener('click', () => {
      const sede = btn.getAttribute('data-sede');
      filtroActual = sede;
      document.querySelectorAll('.filtro-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-filtro') === sede);
      });
      renderizarServicios();
      document.getElementById('servicios').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Control del Modal de Reserva
  const modal = document.getElementById('modal-reserva');
  const form = document.getElementById('form-reserva');
  const boxConfirmacion = document.getElementById('reserva-confirmada-box');
  const inputFecha = document.getElementById('reserva-fecha');

  function abrirModalReserva(servicioId) {
    servicioSeleccionado = SERVICIOS_ZENCAL.find(s => s.id === servicioId);
    if (!servicioSeleccionado) return;

    document.getElementById('modal-titulo').textContent = 'Agendar Cita en ZenCal';
    document.getElementById('modal-servicio-nombre').textContent = servicioSeleccionado.nombre;
    document.getElementById('modal-servicio-detalle').textContent =
      `Sede ${servicioSeleccionado.sede} • ${servicioSeleccionado.duracionMin} min • S/ ${servicioSeleccionado.precio}`;

    const manana = obtenerFechaManana();
    inputFecha.min = new Date().toISOString().split('T')[0];
    inputFecha.value = manana;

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
    if (!servicioSeleccionado) return;

    const fecha = document.getElementById('reserva-fecha').value;
    const hora = document.getElementById('reserva-hora').value;
    const cliente = document.getElementById('reserva-nombre').value.trim();
    const email = document.getElementById('reserva-email').value.trim();

    const nuevaReserva = {
      id: 'ZC-' + Math.floor(1000 + Math.random() * 9000),
      servicioId: servicioSeleccionado.id,
      nombreServicio: servicioSeleccionado.nombre,
      sede: servicioSeleccionado.sede,
      direccion: servicioSeleccionado.direccion,
      duracionMin: servicioSeleccionado.duracionMin,
      precio: servicioSeleccionado.precio,
      fecha,
      hora,
      cliente,
      email,
      estado: 'Confirmada'
    };

    const reservas = obtenerReservas();
    reservas.unshift(nuevaReserva);
    guardarReservas(reservas);

    // Mostrar pantalla de confirmación dentro del modal
    form.style.display = 'none';
    boxConfirmacion.style.display = 'block';
    document.getElementById('confirmacion-texto').innerHTML = `
      Código: <strong>${nuevaReserva.id}</strong><br>
      <strong>${nuevaReserva.nombreServicio}</strong> en Sede ${nuevaReserva.sede}<br>
      ${formatearFechaLegible(fecha, hora)}
    `;
    document.getElementById('btn-google-calendar').href = generarUrlGoogleCalendar(nuevaReserva);
  });

  renderizarServicios();
}

// ==========================================
// LÓGICA DE MI PERFIL (perfil.html)
// ==========================================
function inicializarPerfil() {
  const listaReservasEl = document.getElementById('lista-mis-reservas');
  if (!listaReservasEl) return;

  const modalRep = document.getElementById('modal-reprogramar');
  const formRep = document.getElementById('form-reprogramar');

  function renderizarMisReservas() {
    const reservas = obtenerReservas();

    if (reservas.length === 0) {
      listaReservasEl.innerHTML = `
        <div class="card" style="justify-content: center; text-align: center; padding: 30px;">
          <div>
            <p style="margin-bottom: 12px;">Aún no tienes reservas agendadas.</p>
            <a href="index.html#servicios" class="btn-secondary">Explorar Servicios</a>
          </div>
        </div>
      `;
      return;
    }

    listaReservasEl.innerHTML = reservas
      .map(r => {
        const esCancelada = r.estado === 'Cancelada';
        const urlCal = generarUrlGoogleCalendar(r);
        return `
          <article class="card ${esCancelada ? 'card-cancelada' : ''}">
            <div class="card-info">
              <span class="tag-categoria">Código: ${r.id}</span>
              <h3>${r.nombreServicio}</h3>
              <p><strong>Ubicación:</strong> Sede ${r.sede} — ${r.direccion}</p>
              <p><strong>Fecha:</strong> ${formatearFechaLegible(r.fecha, r.hora)}</p>
              <p><strong>Precio:</strong> S/ ${r.precio} (${r.duracionMin} min)</p>
              <span class="badge ${esCancelada ? 'cancelada' : 'confirmada'}">${r.estado}</span>
              ${
                !esCancelada
                  ? `<div style="margin-top: 8px;">
                      <a href="${urlCal}" target="_blank" rel="noopener" class="link-calendar">
                        📅 Añadir a Google Calendar
                      </a>
                    </div>`
                  : ''
              }
            </div>
            ${
              !esCancelada
                ? `<div class="card-actions">
                    <button type="button" class="btn-secondary btn-modificar" data-id="${r.id}">Modificar</button>
                    <button type="button" class="btn-danger btn-cancelar" data-id="${r.id}">Cancelar</button>
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    // Acción Cancelar
    document.querySelectorAll('.btn-cancelar').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (!confirm('¿Estás segura de que deseas cancelar esta reserva?')) return;
        const reservas = obtenerReservas().map(r =>
          r.id === id ? { ...r, estado: 'Cancelada' } : r
        );
        guardarReservas(reservas);
        renderizarMisReservas();
      });
    });

    // Acción Modificar (abrir modal)
    document.querySelectorAll('.btn-modificar').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const reserva = obtenerReservas().find(r => r.id === id);
        if (!reserva) return;

        document.getElementById('reprogramar-id').value = reserva.id;
        document.getElementById('reprogramar-info').textContent =
          `${reserva.nombreServicio} — Sede ${reserva.sede}`;
        const inputFecha = document.getElementById('reprogramar-fecha');
        inputFecha.min = new Date().toISOString().split('T')[0];
        inputFecha.value = reserva.fecha;
        document.getElementById('reprogramar-hora').value = reserva.hora;

        modalRep.classList.add('open');
        modalRep.setAttribute('aria-hidden', 'false');
      });
    });
  }

  function cerrarModalRep() {
    modalRep.classList.remove('open');
    modalRep.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('cerrar-reprogramar').addEventListener('click', cerrarModalRep);
  document.getElementById('cancelar-reprogramar').addEventListener('click', cerrarModalRep);

  formRep.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('reprogramar-id').value;
    const nuevaFecha = document.getElementById('reprogramar-fecha').value;
    const nuevaHora = document.getElementById('reprogramar-hora').value;

    const reservas = obtenerReservas().map(r =>
      r.id === id ? { ...r, fecha: nuevaFecha, hora: nuevaHora } : r
    );
    guardarReservas(reservas);
    cerrarModalRep();
    renderizarMisReservas();
  });

  renderizarMisReservas();
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarContadorNavbar();
  inicializarInicio();
  inicializarPerfil();
});
