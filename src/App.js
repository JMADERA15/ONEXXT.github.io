import React, { useState } from 'react';
import './App.css';
import Login from './Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('estudiante');
  const [user, setUser] = useState({ username: '', grado: '10-02' });
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [view, setView] = useState('inicio'); // Control de vistas: inicio, biblioteca, perfil, horario, tareas, notas, soporte, logros, offline, profesor-dashboard, subir-archivos, calificaciones
  const [categoriaBiblioteca, setCategoriaBiblioteca] = useState(null);
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);
  const [temaOscuro, setTemaOscuro] = useState(false);
  const [notificaciones, setNotificaciones] = useState([
    { id: 1, tipo: 'tarea', titulo: 'Tarea pendiente', mensaje: 'El proyecto React vence mañana', fecha: '25 Mar', leida: false },
    { id: 2, tipo: 'examen', titulo: 'Recordatorio de examen', mensaje: 'Examen de Matemáticas el viernes', fecha: '24 Mar', leida: true }
  ]);

  // --- DATOS DE PROFESORES ---
  const [profesores] = useState([
    {
      id: 1,
      username: 'prof.garcia',
      password: 'prof123',
      nombre: 'Prof. García',
      materia: 'Matemáticas',
      email: 'garcia@iedvenecia.edu.co',
      avatar: '👨‍🏫',
      grado: '10-02'
    },
    {
      id: 2,
      username: 'prof.lopez',
      password: 'prof123',
      nombre: 'Prof. López',
      materia: 'Física',
      email: 'lopez@iedvenecia.edu.co',
      avatar: '👩‍🏫',
      grado: '10-02'
    },
    {
      id: 3,
      username: 'prof.martinez',
      password: 'prof123',
      nombre: 'Prof. Martínez',
      materia: 'Sistemas',
      email: 'martinez@iedvenecia.edu.co',
      avatar: '👨‍💻',
      grado: '10-02'
    },
    {
      id: 4,
      username: 'prof.rodriguez',
      password: 'prof123',
      nombre: 'Prof. Rodríguez',
      materia: 'Inglés',
      email: 'rodriguez@iedvenecia.edu.co',
      avatar: '👩‍🏫',
      grado: '10-02'
    }
  ]);

  // --- CALIFICACIONES DE PROFESORES ---
  const [calificaciones, setCalificaciones] = useState([
    { id: 1, estudiante: 'Juan Pérez', materia: 'Matemáticas', nota: 4.5, periodo: 1, fecha: '20 Mar 2026', comentario: 'Excelente desempeño en álgebra' },
    { id: 2, estudiante: 'María González', materia: 'Matemáticas', nota: 3.8, periodo: 1, fecha: '20 Mar 2026', comentario: 'Buen progreso, necesita practicar más' },
    { id: 3, estudiante: 'Carlos Rodríguez', materia: 'Física', nota: 4.2, periodo: 1, fecha: '18 Mar 2026', comentario: 'Muy interesado en mecánica' },
    { id: 4, estudiante: 'Ana López', materia: 'Física', nota: 3.5, periodo: 1, fecha: '18 Mar 2026', comentario: 'Requiere atención en conceptos básicos' }
  ]);

  // --- ARCHIVOS SUBIDOS POR PROFESORES ---
  const [archivosProfesores, setArchivosProfesores] = useState([
    {
      id: 1,
      titulo: 'Guía de Matemáticas - Álgebra',
      profesor: 'Prof. García',
      materia: 'Matemáticas',
      tipo: 'PDF',
      tamano: '2.5 MB',
      fechaSubida: '15 Mar 2026',
      descripcion: 'Guía completa de álgebra para el grado 10-02',
      url: '#'
    },
    {
      id: 2,
      titulo: 'Ejercicios de Física - Mecánica',
      profesor: 'Prof. López',
      materia: 'Física',
      tipo: 'PDF',
      tamano: '1.8 MB',
      fechaSubida: '12 Mar 2026',
      descripcion: 'Ejercicios prácticos de mecánica clásica',
      url: '#'
    },
    {
      id: 3,
      titulo: 'Tutorial React JS Básico',
      profesor: 'Prof. Martínez',
      materia: 'Sistemas',
      tipo: 'Video',
      tamano: '45 MB',
      fechaSubida: '10 Mar 2026',
      descripcion: 'Introducción a React para principiantes',
      url: '#'
    }
  ]);

  // --- ARCHIVOS OFFLINE/DESCARGADOS ---
  const [archivosOffline, setArchivosOffline] = useState([
    {
      id: 1,
      titulo: 'Guía de Matemáticas - Álgebra',
      materia: 'Matemáticas',
      tipo: 'PDF',
      tamano: '2.5 MB',
      fechaDescarga: '20 Mar 2026',
      progreso: 100,
      disponible: true
    },
    {
      id: 2,
      titulo: 'Ejercicios de Física - Mecánica',
      materia: 'Física',
      tipo: 'PDF',
      tamano: '1.8 MB',
      fechaDescarga: '18 Mar 2026',
      progreso: 100,
      disponible: true
    },
    {
      id: 3,
      titulo: 'Tutorial React JS Básico',
      materia: 'Sistemas',
      tipo: 'Video',
      tamano: '45 MB',
      fechaDescarga: '15 Mar 2026',
      progreso: 100,
      disponible: true
    }
  ]);

  const [archivosDisponibles, setArchivosDisponibles] = useState([
    {
      id: 4,
      titulo: 'Guía de Inglés - Gramática Avanzada',
      materia: 'Inglés',
      tipo: 'PDF',
      tamano: '3.2 MB',
      descripcion: 'Material completo de gramática para nivel avanzado'
    },
    {
      id: 5,
      titulo: 'Proyecto Final - Desarrollo Web',
      materia: 'Sistemas',
      tipo: 'ZIP',
      tamano: '15 MB',
      descripcion: 'Archivos base para el proyecto final de desarrollo web'
    },
    {
      id: 6,
      titulo: 'Examen Final - Matemáticas 2025',
      materia: 'Matemáticas',
      tipo: 'PDF',
      tamano: '1.2 MB',
      descripcion: 'Examen final del año anterior para práctica'
    }
  ]);

  // --- SISTEMA DE NOTAS ---
  const [notas] = useState([
    { materia: 'Matemáticas', nota: 4.5, actividades: 3 },
    { materia: 'Física', nota: 3.2, actividades: 2 },
    { materia: 'Sistemas', nota: 5.0, actividades: 4 },
    { materia: 'Inglés', nota: 2.8, actividades: 1 }
  ]);

  // --- DATOS DEL HORARIO ---
  const [horario] = useState([
    { dia: 'Lunes', clases: [
      { hora: '7:00-8:30', materia: 'Matemáticas', profesor: 'Prof. García' },
      { hora: '8:30-10:00', materia: 'Física', profesor: 'Prof. López' },
      { hora: '10:30-12:00', materia: 'Sistemas', profesor: 'Prof. Martínez' }
    ]},
    { dia: 'Martes', clases: [
      { hora: '7:00-8:30', materia: 'Inglés', profesor: 'Prof. Rodríguez' },
      { hora: '8:30-10:00', materia: 'Matemáticas', profesor: 'Prof. García' },
      { hora: '10:30-12:00', materia: 'Física', profesor: 'Prof. López' }
    ]},
    { dia: 'Miércoles', clases: [
      { hora: '7:00-8:30', materia: 'Sistemas', profesor: 'Prof. Martínez' },
      { hora: '8:30-10:00', materia: 'Inglés', profesor: 'Prof. Rodríguez' },
      { hora: '10:30-12:00', materia: 'Matemáticas', profesor: 'Prof. García' }
    ]},
    { dia: 'Jueves', clases: [
      { hora: '7:00-8:30', materia: 'Física', profesor: 'Prof. López' },
      { hora: '8:30-10:00', materia: 'Sistemas', profesor: 'Prof. Martínez' },
      { hora: '10:30-12:00', materia: 'Inglés', profesor: 'Prof. Rodríguez' }
    ]},
    { dia: 'Viernes', clases: [
      { hora: '7:00-8:30', materia: 'Matemáticas', profesor: 'Prof. García' },
      { hora: '8:30-10:00', materia: 'Física', profesor: 'Prof. López' },
      { hora: '10:30-12:00', materia: 'Sistemas', profesor: 'Prof. Martínez' }
    ]}
  ]);

  // --- DATOS DEL CALENDARIO ---
  const [eventos] = useState([
    { id: 1, materia: 'Matemáticas', tarea: 'Entrega Taller Álgebra', fecha: '25 Mar' },
    { id: 2, materia: 'Física', tarea: 'Laboratorio Virtual', fecha: '28 Mar' },
    { id: 3, materia: 'Sistemas', tarea: 'Proyecto React ACA 1', fecha: '02 Abr' }
  ]);

  // --- DATOS DE TAREAS ---
  const [tareas] = useState([
    { id: 1, titulo: 'Entregar proyecto React', materia: 'Sistemas', fecha: '28 Mar', prioridad: 'alta', estado: 'pendiente' },
    { id: 2, titulo: 'Resolver ejercicios álgebra', materia: 'Matemáticas', fecha: '30 Mar', prioridad: 'media', estado: 'pendiente' },
    { id: 3, titulo: 'Preparar presentación física', materia: 'Física', fecha: '02 Abr', prioridad: 'alta', estado: 'en_progreso' },
    { id: 4, titulo: 'Leer capítulo inglés', materia: 'Inglés', fecha: '25 Mar', prioridad: 'baja', estado: 'completada' }
  ]);

  // --- DATOS DE MENSAJES ---
  const [mensajes] = useState([
    { id: 1, de: 'Prof. García', asunto: 'Recordatorio examen Matemáticas', mensaje: 'El examen será el próximo viernes. Estudien los capítulos 5-7.', fecha: '24 Mar', leido: false },
    { id: 2, de: 'Prof. López', asunto: 'Material adicional Física', mensaje: 'He subido videos explicativos en la biblioteca.', fecha: '23 Mar', leido: true },
    { id: 3, de: 'Dirección', asunto: 'Convocatoria reunión padres', mensaje: 'Reunión informativa el sábado 29 de marzo.', fecha: '22 Mar', leido: true }
  ]);

  // --- DATOS DE LOGROS ---
  const [logros] = useState([
    { id: 1, titulo: 'Primer Login', descripcion: 'Has iniciado sesión por primera vez', icono: '🎯', desbloqueado: true, fecha: '20 Mar' },
    { id: 2, titulo: 'Bibliotecario', descripcion: 'Has visitado la biblioteca 5 veces', icono: '📚', desbloqueado: true, fecha: '22 Mar' },
    { id: 3, titulo: 'Estudiante Perfecto', descripcion: 'Mantén un promedio de 4.5 por un mes', icono: '⭐', desbloqueado: false, progreso: 75 },
    { id: 4, titulo: 'Tareas Completadas', descripcion: 'Completa 10 tareas en una semana', icono: '✅', desbloqueado: false, progreso: 60 },
    { id: 5, titulo: 'Asistente Perfecto', descripcion: '100% de asistencia por un mes', icono: '📅', desbloqueado: true, fecha: '25 Mar' },
    { id: 6, titulo: 'Comunicador', descripcion: 'Envía 5 mensajes al soporte', icono: '💬', desbloqueado: false, progreso: 20 }
  ]);

  const [datosMaterias, setDatosMaterias] = useState({
    'Matemáticas': [{ id: 1, titulo: 'Guía 1: Álgebra', fecha: '12/03/2026', link: '#' }],
    'Física': [{ id: 3, titulo: 'Guía: Cinemática', fecha: '10/03/2026', link: '#' }],
    'Sistemas': [{ id: 4, titulo: 'Guía: React JS', fecha: '22/03/2026', link: '#' }]
  });

  const handleLogin = (formData) => {
    if (formData.role === 'profesor') {
      // Validar credenciales de profesor
      const profesor = profesores.find(p =>
        p.username === formData.username && p.password === formData.password
      );

      if (profesor) {
        setUser({
          username: profesor.nombre,
          materia: profesor.materia,
          email: profesor.email,
          avatar: profesor.avatar,
          grado: profesor.grado
        });
        setRole('profesor');
        setIsLoggedIn(true);
      } else {
        alert('Credenciales de profesor incorrectas');
        return;
      }
    } else {
      // Login de estudiante (simplificado)
      setUser({ username: formData.username || 'Estudiante', grado: '10-02' });
      setRole('estudiante');
      setIsLoggedIn(true);
    }
  };

  // Función para subir archivo (profesores)
  const subirArchivo = (formData) => {
    const nuevoArchivo = {
      id: Date.now(),
      titulo: formData.titulo,
      profesor: user.username,
      materia: user.materia,
      tipo: formData.tipo,
      tamano: formData.tamano,
      fechaSubida: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      descripcion: formData.descripcion,
      url: '#'
    };

    setArchivosProfesores(prev => [...prev, nuevoArchivo]);

    // Agregar a archivos disponibles para descarga
    const archivoDisponible = {
      id: Date.now() + 1,
      titulo: formData.titulo,
      materia: user.materia,
      tipo: formData.tipo,
      tamano: formData.tamano,
      descripcion: formData.descripcion
    };

    setArchivosDisponibles(prev => [...prev, archivoDisponible]);

    alert('Archivo subido exitosamente y disponible para descarga por estudiantes');
  };

  // Función para agregar calificación
  const agregarCalificacion = (calificacionData) => {
    const nuevaCalificacion = {
      id: Date.now(),
      estudiante: calificacionData.estudiante,
      materia: user.materia,
      nota: parseFloat(calificacionData.nota),
      periodo: calificacionData.periodo,
      fecha: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      comentario: calificacionData.comentario
    };

    setCalificaciones(prev => [...prev, nuevaCalificacion]);
    alert('Calificación registrada exitosamente');
  };

  // Función para enviar ticket de soporte
  const enviarSoporte = (e) => {
    e.preventDefault();
    alert("Ticket enviado al equipo técnico del IED Venecia. Te contactaremos pronto.");
    e.target.reset();
  };

  // Función para cambiar tema
  const toggleTema = () => {
    setTemaOscuro(!temaOscuro);
  };

  // Función para descargar archivo
  const descargarArchivo = (archivoId) => {
    const archivo = archivosDisponibles.find(a => a.id === archivoId);
    if (!archivo) return;

    // Simular descarga con progreso
    const nuevoArchivo = {
      ...archivo,
      fechaDescarga: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      progreso: 0,
      disponible: false
    };

    setArchivosDisponibles(prev => prev.filter(a => a.id !== archivoId));

    // Simular progreso de descarga
    let progreso = 0;
    const intervalo = setInterval(() => {
      progreso += Math.random() * 30;
      if (progreso >= 100) {
        progreso = 100;
        clearInterval(intervalo);
        setArchivosOffline(prev => [...prev, { ...nuevoArchivo, progreso: 100, disponible: true }]);
      } else {
        // Actualizar progreso en archivos disponibles temporalmente
        setArchivosDisponibles(prev => prev.map(a =>
          a.id === archivoId ? { ...a, progreso, descargando: true } : a
        ));
      }
    }, 500);
  };

  // Función para eliminar archivo descargado
  const eliminarArchivo = (archivoId) => {
    setArchivosOffline(prev => prev.filter(a => a.id !== archivoId));
  };

  // Función para abrir archivo
  const abrirArchivo = (archivo) => {
    alert(`Abriendo archivo: ${archivo.titulo}\nTipo: ${archivo.tipo}\nTamaño: ${archivo.tamano}`);
  };

  return (
    <div className="app-viewport">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        /* --- DASHBOARD --- */
        <div className="dashboard-layout">
          <aside className="side-nav">
            <div className="nav-logo">VENECIA <span>IED</span></div>
            <div className="sidebar-profile">
              <div className="user-avatar-large">{role === 'profesor' ? user.avatar : user.username[0]}</div>
              <h4>{user.username}</h4>
              <span>{role === 'profesor' ? `Profesor de ${user.materia}` : `Grado: ${user.grado}`}</span>
            </div>

            {/* NAVEGACIÓN PARA ESTUDIANTES */}
            {role === 'estudiante' && (
              <div className="nav-items">
                <div className={`nav-link ${view === 'inicio' ? 'active' : ''}`} onClick={() => {setView('inicio'); setMateriaSeleccionada(null); setCategoriaBiblioteca(null); setTareaSeleccionada(null)}}>🏠 Inicio</div>
                <div className={`nav-link ${view === 'biblioteca' || view === 'biblioteca-detalle' ? 'active' : ''}`} onClick={() => {setView('biblioteca'); setCategoriaBiblioteca(null); setTareaSeleccionada(null)}}>📚 Biblioteca</div>
                <div className={`nav-link ${view === 'horario' ? 'active' : ''}`} onClick={() => {setView('horario'); setTareaSeleccionada(null)}}>📅 Horario</div>
                <div className={`nav-link ${view === 'tareas' ? 'active' : ''}`} onClick={() => {setView('tareas'); setTareaSeleccionada(null)}}>
                  ✅ Tareas
                  {tareas.filter(t => t.estado === 'pendiente').length > 0 && (
                    <span className="notification-badge">{tareas.filter(t => t.estado === 'pendiente').length}</span>
                  )}
                </div>
                <div className={`nav-link ${view === 'mensajes' ? 'active' : ''}`} onClick={() => {setView('mensajes'); setTareaSeleccionada(null)}}>
                  💬 Mensajes
                  {mensajes.filter(m => !m.leido).length > 0 && (
                    <span className="notification-badge">{mensajes.filter(m => !m.leido).length}</span>
                  )}
                </div>
                <div className={`nav-link ${view === 'notas' ? 'active' : ''}`} onClick={() => setView('notas')}>📊 Mis Notas</div>
                <div className={`nav-link ${view === 'perfil' ? 'active' : ''}`} onClick={() => setView('perfil')}>👤 Perfil</div>
                <div className={`nav-link ${view === 'logros' ? 'active' : ''}`} onClick={() => setView('logros')}>🏆 Logros</div>
                <div className={`nav-link ${view === 'offline' ? 'active' : ''}`} onClick={() => setView('offline')}>📱 Offline</div>
                <div className={`nav-link ${view === 'soporte' ? 'active' : ''}`} onClick={() => setView('soporte')}>🎧 Soporte</div>
              </div>
            )}

            {/* NAVEGACIÓN PARA PROFESORES */}
            {role === 'profesor' && (
              <div className="nav-items">
                <div className={`nav-link ${view === 'profesor-dashboard' ? 'active' : ''}`} onClick={() => setView('profesor-dashboard')}>📊 Dashboard</div>
                <div className={`nav-link ${view === 'subir-archivos' ? 'active' : ''}`} onClick={() => setView('subir-archivos')}>⬆️ Subir Archivos</div>
                <div className={`nav-link ${view === 'calificaciones' ? 'active' : ''}`} onClick={() => setView('calificaciones')}>📝 Calificaciones</div>
                <div className={`nav-link ${view === 'profesor-perfil' ? 'active' : ''}`} onClick={() => setView('profesor-perfil')}>👨‍🏫 Mi Perfil</div>
                <div className={`nav-link ${view === 'profesor-archivos' ? 'active' : ''}`} onClick={() => setView('profesor-archivos')}>📁 Mis Archivos</div>
                <div className={`nav-link ${view === 'soporte' ? 'active' : ''}`} onClick={() => setView('soporte')}>🎧 Soporte</div>
              </div>
            )}

            <div className="nav-link logout" onClick={() => setIsLoggedIn(false)}>Cerrar Sesión</div>
          </aside>

          <main className="main-portal">
            <header className="portal-header">
              <div className="header-left">
                <div className="welcome-message">
                  <h2>¡Hola, {user.username}!</h2>
                  <p>¿Qué vas a aprender hoy?</p>
                </div>
                <div className="current-date">
                  📅 {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
              <div className="header-right">
                <div className="quick-stats">
                  <div className="quick-stat">
                    <span className="stat-icon">📚</span>
                    <div className="stat-info">
                      <span className="stat-value">{tareas.filter(t => t.estado === 'pendiente').length}</span>
                      <span className="stat-label">Tareas</span>
                    </div>
                  </div>
                  <div className="quick-stat">
                    <span className="stat-icon">💬</span>
                    <div className="stat-info">
                      <span className="stat-value">{mensajes.filter(m => !m.leido).length}</span>
                      <span className="stat-label">Mensajes</span>
                    </div>
                  </div>
                  <div className="quick-stat">
                    <span className="stat-icon">📊</span>
                    <div className="stat-info">
                      <span className="stat-value">4.2</span>
                      <span className="stat-label">Promedio</span>
                    </div>
                  </div>
                </div>
                <div className="search-box">
                  <input type="text" placeholder="Buscar..." onChange={(e) => setBusqueda(e.target.value)} />
                </div>
                <div className="header-actions">
                  <button className="theme-toggle" onClick={toggleTema}>
                    {temaOscuro ? '☀️' : '🌙'}
                  </button>
                  <div className="notification-bell">
                    🔔
                    {notificaciones.filter(n => !n.leida).length > 0 && (
                      <span className="notification-count">{notificaciones.filter(n => !n.leida).length}</span>
                    )}
                  </div>
                </div>
                <div className="user-profile">
                  <div className="stat-pill">ONEXXT v2.0</div>
                </div>
              </div>
            </header>

            <section className="portal-content">
              {view === 'inicio' ? (
                !materiaSeleccionada ? (
                  <div className="dashboard-grid-main">
                    {/* COLUMNA IZQUIERDA: MATERIAS */}
                    <div className="left-column">
                      <div className="welcome-banner-pro">
                        <h2>Panel Académico</h2>
                        <p>Gestiona tus guías del IED Venecia de forma centralizada.</p>
                      </div>
                      <div className="grid-courses">
                        {Object.keys(datosMaterias)
                          .filter(m => m.toLowerCase().includes(busqueda.toLowerCase()))
                          .map((materia) => (
                          <div className="course-item" key={materia} onClick={() => setMateriaSeleccionada(materia)}>
                            <h3>{materia}</h3>
                            <p>{datosMaterias[materia].length} Guías</p>
                            <button className="btn-action">Ver Material</button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* COLUMNA DERECHA: CALENDARIO (Nuevo) */}
                    <div className="right-sidebar-content">
                      <div className="calendar-card">
                        <h3>Calendario de Tareas</h3>
                        <div className="event-list">
                          {eventos.map(ev => (
                            <div key={ev.id} className="event-item">
                              <div className="event-date">
                                <span>{ev.fecha.split(' ')[0]}</span>
                                <small>{ev.fecha.split(' ')[1]}</small>
                              </div>
                              <div className="event-info">
                                <h4>{ev.materia}</h4>
                                <p>{ev.tarea}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* VISTA DE ARCHIVOS (Mantenida) */
                  <div className="files-container">
                    <button className="btn-back" onClick={() => setMateriaSeleccionada(null)}>← Volver</button>
                    <div className="files-list">
                      <h3>{materiaSeleccionada}</h3>
                      {datosMaterias[materiaSeleccionada].map(file => (
                        <div className="file-row" key={file.id}>
                          <div className="file-info"><h4>{file.titulo}</h4><small>{file.fecha}</small></div>
                          <a href={file.link} className="btn-download">PDF</a>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ) : view === 'biblioteca' ? (
                /* --- VISTA: BIBLIOTECA --- */
                <div className="library-view">
                  <div className="library-header">
                    <h3>📚 Biblioteca Digital IED Venecia</h3>
                    <p>Accede a recursos adicionales, apuntes y material complementario</p>
                  </div>
                  <div className="library-content">
                    <div className="library-categories">
                      <div className="category-card" onClick={() => {setCategoriaBiblioteca('apuntes'); setView('biblioteca-detalle')}}>
                        <div className="category-icon">📖</div>
                        <h4>Apuntes de Clase</h4>
                        <p>Resúmenes y notas tomadas en clase</p>
                      </div>
                      <div className="category-card" onClick={() => {setCategoriaBiblioteca('complementario'); setView('biblioteca-detalle')}}>
                        <div className="category-icon">🔬</div>
                        <h4>Material Complementario</h4>
                        <p>Recursos adicionales para profundizar</p>
                      </div>
                      <div className="category-card" onClick={() => {setCategoriaBiblioteca('pdf'); setView('biblioteca-detalle')}}>
                        <div className="category-icon">📄</div>
                        <h4>Documentos PDF</h4>
                        <p>Guías, manuales y documentos oficiales</p>
                      </div>
                      <div className="category-card" onClick={() => {setCategoriaBiblioteca('videos'); setView('biblioteca-detalle')}}>
                        <div className="category-icon">🎥</div>
                        <h4>Videos Educativos</h4>
                        <p>Contenido multimedia explicativo</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : view === 'biblioteca-detalle' ? (
                /* --- VISTA: DETALLE DE BIBLIOTECA --- */
                <div className="library-detail-view">
                  <div className="library-detail-header">
                    <button className="btn-back" onClick={() => {setView('biblioteca'); setCategoriaBiblioteca(null)}}>← Volver a Biblioteca</button>
                    <h3>
                      {categoriaBiblioteca === 'apuntes' && '📖 Apuntes de Clase'}
                      {categoriaBiblioteca === 'complementario' && '🔬 Material Complementario'}
                      {categoriaBiblioteca === 'pdf' && '📄 Documentos PDF'}
                      {categoriaBiblioteca === 'videos' && '🎥 Videos Educativos'}
                    </h3>
                  </div>
                  <div className="library-resources">
                    {categoriaBiblioteca === 'apuntes' && (
                      <div className="resource-list">
                        <div className="resource-item">
                          <div className="resource-info">
                            <h4>Apuntes Matemáticas - Álgebra</h4>
                            <p>Resumen completo de la unidad de álgebra lineal</p>
                            <small>Subido: 20/03/2026</small>
                          </div>
                          <a href="#" className="btn-download">Ver Apuntes</a>
                        </div>
                        <div className="resource-item">
                          <div className="resource-info">
                            <h4>Notas Física - Mecánica</h4>
                            <p>Conceptos fundamentales de cinemática y dinámica</p>
                            <small>Subido: 18/03/2026</small>
                          </div>
                          <a href="#" className="btn-download">Ver Apuntes</a>
                        </div>
                      </div>
                    )}
                    {categoriaBiblioteca === 'complementario' && (
                      <div className="resource-list">
                        <div className="resource-item">
                          <div className="resource-info">
                            <h4>Guía Extra: Programación en Python</h4>
                            <p>Material adicional para profundizar en Python</p>
                            <small>Subido: 15/03/2026</small>
                          </div>
                          <a href="#" className="btn-download">Descargar</a>
                        </div>
                      </div>
                    )}
                    {categoriaBiblioteca === 'pdf' && (
                      <div className="resource-list">
                        <div className="resource-item">
                          <div className="resource-info">
                            <h4>Manual de Física Cuántica</h4>
                            <p>Documento oficial del colegio</p>
                            <small>Subido: 10/03/2026</small>
                          </div>
                          <a href="#" className="btn-download">PDF</a>
                        </div>
                      </div>
                    )}
                    {categoriaBiblioteca === 'videos' && (
                      <div className="resource-list">
                        <div className="resource-item">
                          <div className="resource-info">
                            <h4>Video: Introducción a React</h4>
                            <p>Tutorial explicativo de 15 minutos</p>
                            <small>Subido: 22/03/2026</small>
                          </div>
                          <a href="#" className="btn-download">Ver Video</a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : view === 'horario' ? (
                /* --- VISTA: HORARIO --- */
                <div className="schedule-view">
                  <div className="schedule-header">
                    <h3>📅 Horario de Clases - Semana Actual</h3>
                    <p>Grado: {user.grado}</p>
                  </div>
                  <div className="schedule-grid">
                    {horario.map((dia, index) => (
                      <div key={index} className="schedule-day">
                        <h4 className="day-title">{dia.dia}</h4>
                        <div className="day-classes">
                          {dia.clases.map((clase, idx) => (
                            <div key={idx} className="class-item">
                              <div className="class-time">{clase.hora}</div>
                              <div className="class-info">
                                <h5>{clase.materia}</h5>
                                <p>{clase.profesor}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'tareas' ? (
                /* --- VISTA: TAREAS --- */
                <div className="tasks-view">
                  <div className="tasks-header">
                    <h3>✅ Mis Tareas Pendientes</h3>
                    <div className="tasks-stats">
                      <span className="stat-item">Pendientes: {tareas.filter(t => t.estado === 'pendiente').length}</span>
                      <span className="stat-item">En progreso: {tareas.filter(t => t.estado === 'en_progreso').length}</span>
                      <span className="stat-item">Completadas: {tareas.filter(t => t.estado === 'completada').length}</span>
                    </div>
                  </div>
                  <div className="tasks-list">
                    {tareas.map((tarea) => (
                      <div key={tarea.id} className={`task-item ${tarea.estado}`}>
                        <div className="task-content">
                          <div className="task-header">
                            <h4>{tarea.titulo}</h4>
                            <span className={`priority-badge ${tarea.prioridad}`}>{tarea.prioridad}</span>
                          </div>
                          <p className="task-subject">{tarea.materia}</p>
                          <div className="task-footer">
                            <span className="task-date">📅 {tarea.fecha}</span>
                            <span className={`task-status ${tarea.estado}`}>{tarea.estado.replace('_', ' ')}</span>
                          </div>
                        </div>
                        <div className="task-actions">
                          {tarea.estado !== 'completada' && (
                            <button className="btn-complete" onClick={() => {/* lógica para completar */}}>
                              ✓ Completar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'mensajes' ? (
                /* --- VISTA: MENSAJES --- */
                <div className="messages-view">
                  <div className="messages-header">
                    <h3>💬 Centro de Mensajes</h3>
                    <div className="messages-stats">
                      <span className="unread-count">
                        {mensajes.filter(m => !m.leido).length} sin leer
                      </span>
                    </div>
                  </div>
                  <div className="messages-list">
                    {mensajes.map((mensaje) => (
                      <div key={mensaje.id} className={`message-item ${!mensaje.leido ? 'unread' : ''}`}>
                        <div className="message-sender">
                          <div className="sender-avatar">{mensaje.de[0]}</div>
                          <div className="sender-info">
                            <h4>{mensaje.de}</h4>
                            <span className="message-date">{mensaje.fecha}</span>
                          </div>
                        </div>
                        <div className="message-content">
                          <h5>{mensaje.asunto}</h5>
                          <p>{mensaje.mensaje}</p>
                        </div>
                        {!mensaje.leido && <div className="unread-indicator"></div>}
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'perfil' ? (
                /* --- VISTA: PERFIL --- */
                <div className="profile-view">
                  <div className="profile-header">
                    <div className="profile-avatar-large">
                      {user.username[0]}
                    </div>
                    <div className="profile-info">
                      <h3>{user.username}</h3>
                      <p>Estudiante - Grado {user.grado}</p>
                      <div className="profile-stats">
                        <div className="stat">
                          <span className="stat-number">4.2</span>
                          <span className="stat-label">Promedio</span>
                        </div>
                        <div className="stat">
                          <span className="stat-number">12</span>
                          <span className="stat-label">Materias</span>
                        </div>
                        <div className="stat">
                          <span className="stat-number">85%</span>
                          <span className="stat-label">Asistencia</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="profile-details">
                    <div className="detail-section">
                      <h4>📊 Rendimiento Académico</h4>
                      <div className="performance-grid">
                        <div className="performance-item">
                          <span className="subject">Matemáticas</span>
                          <span className="grade">4.5</span>
                        </div>
                        <div className="performance-item">
                          <span className="subject">Física</span>
                          <span className="grade">3.8</span>
                        </div>
                        <div className="performance-item">
                          <span className="subject">Sistemas</span>
                          <span className="grade">4.7</span>
                        </div>
                        <div className="performance-item">
                          <span className="subject">Inglés</span>
                          <span className="grade">3.9</span>
                        </div>
                      </div>
                    </div>
                    <div className="detail-section">
                      <h4>🎯 Metas del Periodo</h4>
                      <div className="goals-list">
                        <div className="goal-item">
                          <span className="goal-text">Mejorar promedio a 4.0</span>
                          <span className="goal-progress">75%</span>
                        </div>
                        <div className="goal-item">
                          <span className="goal-text">Completar todas las tareas</span>
                          <span className="goal-progress">60%</span>
                        </div>
                        <div className="goal-item">
                          <span className="goal-text">Participar en 5 actividades</span>
                          <span className="goal-progress">40%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : view === 'logros' ? (
                /* --- VISTA: LOGROS --- */
                <div className="achievements-view">
                  <div className="achievements-header">
                    <h3>🏆 Mis Logros</h3>
                    <p>¡Sigue aprendiendo para desbloquear más recompensas!</p>
                    <div className="achievements-stats">
                      <div className="stat">
                        <span className="stat-number">{logros.filter(l => l.desbloqueado).length}</span>
                        <span className="stat-label">Desbloqueados</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{logros.filter(l => !l.desbloqueado).length}</span>
                        <span className="stat-label">Pendientes</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{Math.round(logros.filter(l => l.desbloqueado).length / logros.length * 100)}%</span>
                        <span className="stat-label">Completado</span>
                      </div>
                    </div>
                  </div>
                  <div className="achievements-grid">
                    {logros.map((logro) => (
                      <div key={logro.id} className={`achievement-card ${logro.desbloqueado ? 'unlocked' : 'locked'}`}>
                        <div className="achievement-icon">
                          {logro.desbloqueado ? logro.icono : '🔒'}
                        </div>
                        <div className="achievement-content">
                          <h4>{logro.titulo}</h4>
                          <p>{logro.descripcion}</p>
                          {logro.desbloqueado ? (
                            <div className="achievement-date">Desbloqueado: {logro.fecha}</div>
                          ) : (
                            <div className="achievement-progress">
                              <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${logro.progreso || 0}%` }}></div>
                              </div>
                              <span className="progress-text">{logro.progreso || 0}%</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'offline' ? (
                /* --- VISTA: ARCHIVOS OFFLINE --- */
                <div className="offline-view">
                  <div className="offline-header">
                    <h3>📱 Archivos Offline</h3>
                    <p>Descarga materiales para estudiar sin conexión a internet</p>
                    <div className="offline-stats">
                      <div className="stat">
                        <span className="stat-number">{archivosOffline.length}</span>
                        <span className="stat-label">Descargados</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{archivosDisponibles.length}</span>
                        <span className="stat-label">Disponibles</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{archivosOffline.reduce((total, archivo) => {
                          const tamano = parseFloat(archivo.tamano.replace(' MB', ''));
                          return total + tamano;
                        }, 0).toFixed(1)} MB</span>
                        <span className="stat-label">Espacio usado</span>
                      </div>
                    </div>
                  </div>

                  {/* Archivos Descargados */}
                  <div className="offline-section">
                    <h4>📂 Archivos Descargados</h4>
                    <div className="offline-files-grid">
                      {archivosOffline.map(archivo => (
                        <div key={archivo.id} className="offline-file-card downloaded">
                          <div className="file-icon">
                            {archivo.tipo === 'PDF' ? '📄' : archivo.tipo === 'Video' ? '🎥' : '📦'}
                          </div>
                          <div className="file-info">
                            <h5>{archivo.titulo}</h5>
                            <p className="file-meta">{archivo.materia} • {archivo.tipo} • {archivo.tamano}</p>
                            <p className="file-date">Descargado: {archivo.fechaDescarga}</p>
                          </div>
                          <div className="file-actions">
                            <button
                              className="btn-open"
                              onClick={() => abrirArchivo(archivo)}
                            >
                              Abrir
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => eliminarArchivo(archivo.id)}
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Archivos Disponibles para Descargar */}
                  <div className="offline-section">
                    <h4>⬇️ Disponibles para Descargar</h4>
                    <div className="offline-files-grid">
                      {archivosDisponibles.map(archivo => (
                        <div key={archivo.id} className="offline-file-card available">
                          <div className="file-icon">
                            {archivo.tipo === 'PDF' ? '📄' : archivo.tipo === 'Video' ? '🎥' : '📦'}
                          </div>
                          <div className="file-info">
                            <h5>{archivo.titulo}</h5>
                            <p className="file-meta">{archivo.materia} • {archivo.tipo} • {archivo.tamano}</p>
                            <p className="file-description">{archivo.descripcion}</p>
                          </div>
                          <div className="file-actions">
                            {archivo.descargando ? (
                              <div className="download-progress">
                                <div className="progress-bar">
                                  <div className="progress-fill" style={{width: `${archivo.progreso || 0}%`}}></div>
                                </div>
                                <span className="progress-text">{Math.round(archivo.progreso || 0)}%</span>
                              </div>
                            ) : (
                              <button
                                className="btn-download"
                                onClick={() => descargarArchivo(archivo.id)}
                              >
                                ⬇️ Descargar
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : view === 'notas' ? (
                /* --- VISTA: CALIFICACIONES --- */
                <div className="grades-view">
                  <div className="grades-header">
                    <h3>📊 Reporte de Calificaciones - Periodo 1</h3>
                    <p>Resumen de rendimiento para {user.username}</p>
                  </div>
                  <div className="grades-table">
                    <div className="table-row head">
                      <span>Asignatura</span>
                      <span>Actividades</span>
                      <span>Nota Final</span>
                      <span>Estado</span>
                    </div>
                    {notas.map((n, index) => (
                      <div className="table-row" key={index}>
                        <span className="m-name">{n.materia}</span>
                        <span>{n.actividades} entregadas</span>
                        <span className="m-grade">{n.nota.toFixed(1)}</span>
                        <span className={`m-status ${n.nota >= 3 ? 'pass' : 'fail'}`}>
                          {n.nota >= 3 ? 'Aprobado' : 'Riesgo'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'profesor-dashboard' ? (
                /* --- DASHBOARD PROFESOR --- */
                <div className="profesor-dashboard">
                  <div className="dashboard-header">
                    <h3>📊 Panel de Control - {user.materia}</h3>
                    <p>Bienvenido, {user.username}</p>
                  </div>

                  <div className="dashboard-stats">
                    <div className="stat-card">
                      <div className="stat-icon">📁</div>
                      <div className="stat-info">
                        <span className="stat-number">{archivosProfesores.filter(a => a.profesor === user.username).length}</span>
                        <span className="stat-label">Archivos Subidos</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📝</div>
                      <div className="stat-info">
                        <span className="stat-number">{calificaciones.filter(c => c.materia === user.materia).length}</span>
                        <span className="stat-label">Calificaciones</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">👥</div>
                      <div className="stat-info">
                        <span className="stat-number">32</span>
                        <span className="stat-label">Estudiantes</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📊</div>
                      <div className="stat-info">
                        <span className="stat-number">4.1</span>
                        <span className="stat-label">Promedio Clase</span>
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-sections">
                    <div className="dashboard-section">
                      <h4>📝 Calificaciones Recientes</h4>
                      <div className="recent-grades">
                        {calificaciones.filter(c => c.materia === user.materia).slice(-3).map(calif => (
                          <div key={calif.id} className="grade-item">
                            <div className="grade-info">
                              <span className="student-name">{calif.estudiante}</span>
                              <span className="grade-date">{calif.fecha}</span>
                            </div>
                            <span className={`grade-value ${calif.nota >= 4.0 ? 'excellent' : calif.nota >= 3.0 ? 'good' : 'needs-improvement'}`}>
                              {calif.nota}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="dashboard-section">
                      <h4>📁 Archivos Recientes</h4>
                      <div className="recent-files">
                        {archivosProfesores.filter(a => a.profesor === user.username).slice(-3).map(archivo => (
                          <div key={archivo.id} className="file-item">
                            <div className="file-icon">{archivo.tipo === 'PDF' ? '📄' : archivo.tipo === 'Video' ? '🎥' : '📦'}</div>
                            <div className="file-info">
                              <span className="file-name">{archivo.titulo}</span>
                              <span className="file-date">{archivo.fechaSubida}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : view === 'subir-archivos' ? (
                /* --- SUBIR ARCHIVOS --- */
                <div className="upload-view">
                  <div className="upload-header">
                    <h3>⬆️ Subir Archivos para Estudiantes</h3>
                    <p>Comparte material educativo con tus estudiantes</p>
                  </div>

                  <div className="upload-form-container">
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target);
                      subirArchivo({
                        titulo: formData.get('titulo'),
                        tipo: formData.get('tipo'),
                        tamano: formData.get('tamano'),
                        descripcion: formData.get('descripcion')
                      });
                      e.target.reset();
                    }} className="upload-form">
                      <div className="form-group">
                        <label>Título del archivo</label>
                        <input type="text" name="titulo" required placeholder="Ej: Guía de Álgebra Avanzada" />
                      </div>

                      <div className="form-group">
                        <label>Tipo de archivo</label>
                        <select name="tipo" required>
                          <option value="">Seleccionar tipo</option>
                          <option value="PDF">📄 PDF</option>
                          <option value="Video">🎥 Video</option>
                          <option value="ZIP">📦 Archivo Comprimido</option>
                          <option value="Imagen">🖼️ Imagen</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Tamaño aproximado</label>
                        <input type="text" name="tamano" required placeholder="Ej: 2.5 MB" />
                      </div>

                      <div className="form-group">
                        <label>Descripción</label>
                        <textarea name="descripcion" rows="4" required placeholder="Describe el contenido del archivo..."></textarea>
                      </div>

                      <button type="submit" className="btn-upload">⬆️ Subir Archivo</button>
                    </form>
                  </div>
                </div>
              ) : view === 'calificaciones' ? (
                /* --- GESTIÓN DE CALIFICACIONES --- */
                <div className="grades-teacher-view">
                  <div className="grades-header">
                    <h3>📝 Gestión de Calificaciones - {user.materia}</h3>
                    <p>Registra y administra las calificaciones de tus estudiantes</p>
                  </div>

                  <div className="grades-actions">
                    <button
                      className="btn-add-grade"
                      onClick={() => setView('agregar-calificacion')}
                    >
                      ➕ Agregar Calificación
                    </button>
                  </div>

                  <div className="grades-table">
                    <div className="grades-table-header">
                      <span>Estudiante</span>
                      <span>Nota</span>
                      <span>Periodo</span>
                      <span>Fecha</span>
                      <span>Comentario</span>
                    </div>
                    {calificaciones.filter(c => c.materia === user.materia).map(calif => (
                      <div key={calif.id} className="grade-row">
                        <span className="student-name">{calif.estudiante}</span>
                        <span className={`grade-value ${calif.nota >= 4.0 ? 'excellent' : calif.nota >= 3.0 ? 'good' : 'needs-improvement'}`}>
                          {calif.nota}
                        </span>
                        <span className="grade-period">{calif.periodo}</span>
                        <span className="grade-date">{calif.fecha}</span>
                        <span className="grade-comment">{calif.comentario}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : view === 'agregar-calificacion' ? (
                /* --- AGREGAR CALIFICACIÓN --- */
                <div className="add-grade-view">
                  <div className="add-grade-header">
                    <h3>➕ Agregar Nueva Calificación</h3>
                    <p>Registra la calificación de un estudiante</p>
                  </div>

                  <div className="add-grade-form-container">
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target);
                      agregarCalificacion({
                        estudiante: formData.get('estudiante'),
                        nota: formData.get('nota'),
                        periodo: formData.get('periodo'),
                        comentario: formData.get('comentario')
                      });
                      setView('calificaciones');
                    }} className="add-grade-form">
                      <div className="form-group">
                        <label>Estudiante</label>
                        <select name="estudiante" required>
                          <option value="">Seleccionar estudiante</option>
                          <option value="Juan Pérez">Juan Pérez</option>
                          <option value="María González">María González</option>
                          <option value="Carlos Rodríguez">Carlos Rodríguez</option>
                          <option value="Ana López">Ana López</option>
                          <option value="Pedro Martínez">Pedro Martínez</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Nota (0.0 - 5.0)</label>
                        <input type="number" name="nota" min="0" max="5" step="0.1" required placeholder="4.5" />
                      </div>

                      <div className="form-group">
                        <label>Periodo</label>
                        <select name="periodo" required>
                          <option value="1">Periodo 1</option>
                          <option value="2">Periodo 2</option>
                          <option value="3">Periodo 3</option>
                          <option value="4">Periodo 4</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Comentario</label>
                        <textarea name="comentario" rows="3" required placeholder="Comentarios sobre el desempeño..."></textarea>
                      </div>

                      <div className="form-actions">
                        <button type="button" className="btn-cancel" onClick={() => setView('calificaciones')}>Cancelar</button>
                        <button type="submit" className="btn-save">💾 Guardar Calificación</button>
                      </div>
                    </form>
                  </div>
                </div>
              ) : view === 'profesor-perfil' ? (
                /* --- PERFIL PROFESOR --- */
                <div className="profesor-profile-view">
                  <div className="profile-header">
                    <div className="profile-avatar-large">{user.avatar}</div>
                    <div className="profile-info">
                      <h3>{user.username}</h3>
                      <p>Profesor de {user.materia}</p>
                      <p className="profile-email">{user.email}</p>
                    </div>
                  </div>

                  <div className="profile-details">
                    <div className="detail-section">
                      <h4>📊 Estadísticas del Periodo</h4>
                      <div className="stats-grid">
                        <div className="stat-item">
                          <span className="stat-value">32</span>
                          <span className="stat-label">Estudiantes</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-value">{archivosProfesores.filter(a => a.profesor === user.username).length}</span>
                          <span className="stat-label">Archivos Subidos</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-value">{calificaciones.filter(c => c.materia === user.materia).length}</span>
                          <span className="stat-label">Calificaciones</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-value">4.1</span>
                          <span className="stat-label">Promedio Clase</span>
                        </div>
                      </div>
                    </div>

                    <div className="detail-section">
                      <h4>👨‍🏫 Información Profesional</h4>
                      <div className="professional-info">
                        <div className="info-item">
                          <span className="info-label">Materia:</span>
                          <span className="info-value">{user.materia}</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Grado:</span>
                          <span className="info-value">{user.grado}</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Email:</span>
                          <span className="info-value">{user.email}</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Usuario:</span>
                          <span className="info-value">{user.username.split('.')[1] || user.username}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : view === 'profesor-archivos' ? (
                /* --- ARCHIVOS DEL PROFESOR --- */
                <div className="profesor-files-view">
                  <div className="files-header">
                    <h3>📁 Mis Archivos Subidos</h3>
                    <p>Archivos que has compartido con tus estudiantes</p>
                  </div>

                  <div className="files-stats">
                    <div className="stat">
                      <span className="stat-number">{archivosProfesores.filter(a => a.profesor === user.username).length}</span>
                      <span className="stat-label">Total Archivos</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">{archivosProfesores.filter(a => a.profesor === user.username).reduce((total, a) => {
                        const tamano = parseFloat(a.tamano.replace(' MB', ''));
                        return total + tamano;
                      }, 0).toFixed(1)} MB</span>
                      <span className="stat-label">Espacio Usado</span>
                    </div>
                  </div>

                  <div className="files-grid">
                    {archivosProfesores.filter(a => a.profesor === user.username).map(archivo => (
                      <div key={archivo.id} className="file-card">
                        <div className="file-icon">{archivo.tipo === 'PDF' ? '📄' : archivo.tipo === 'Video' ? '🎥' : '📦'}</div>
                        <div className="file-info">
                          <h4>{archivo.titulo}</h4>
                          <p className="file-meta">{archivo.materia} • {archivo.tipo} • {archivo.tamano}</p>
                          <p className="file-description">{archivo.descripcion}</p>
                          <p className="file-date">Subido: {archivo.fechaSubida}</p>
                        </div>
                        <div className="file-actions">
                          <button className="btn-view">👁️ Ver</button>
                          <button className="btn-download">⬇️ Descargar</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* --- SOPORTE TÉCNICO --- */
                <div className="support-view">
                  <div className="support-card">
                    <h3>🎧 Centro de Soporte IED Venecia</h3>
                    <p>¿Tienes problemas con la plataforma? Envía un mensaje.</p>
                    <form onSubmit={enviarSoporte} className="support-form">
                      <select required>
                        <option value="">Selecciona el motivo...</option>
                        <option value="error">Error técnico</option>
                        <option value="acceso">Problemas de acceso</option>
                        <option value="otro">Otra consulta</option>
                      </select>
                      <textarea placeholder="Describe detalladamente tu situación..." required rows="5"></textarea>
                      <button type="submit" className="btn-upload-now">Enviar Reporte</button>
                    </form>
                  </div>
                </div>
              )}
            </section>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;