import React from 'react';
import PerfilProfesor from './components/PerfilProfesor';

function Dashboard({ user, vistaActual, setVistaActual, onLogout }) {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-logo">ONEXXT</div>
        <nav>
          <button 
            className={vistaActual === 'inicio' ? 'active' : ''} 
            onClick={() => setVistaActual('inicio')}>🏠 Inicio</button>
          <button 
            className={vistaActual === 'perfil' ? 'active' : ''} 
            onClick={() => setVistaActual('perfil')}>👤 Mi Perfil</button>
          <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
        </nav>
      </aside>

      <main className="dashboard-content">
        <header className="top-header">
          <h1>{vistaActual === 'inicio' ? 'Panel de Control' : 'Mi Perfil Profesional'}</h1>
          <div className="user-avatar" onClick={() => setVistaActual('perfil')}>
            {user.iniciales}
          </div>
        </header>

        {vistaActual === 'inicio' ? (
          <div className="welcome-section">
            <div className="info-card">
              <h3>🏫 Resumen de Cátedra</h3>
              <p>Materia: <strong>{user.materia}</strong></p>
              <p>Estado del Sistema: <span style={{color: '#10b981'}}>● En línea</span></p>
            </div>
          </div>
        ) : (
          <PerfilProfesor user={user} />
        )}
      </main>
    </div>
  );
}

export default Dashboard;