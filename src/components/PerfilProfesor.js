import React from 'react';

function PerfilProfesor({ user }) {
  return (
    <section className="profile-view">
      <div className="profile-header-card">
        <div className="big-avatar">{user.iniciales}</div>
        <h2>{user.nombre}</h2>
        <span className="role-badge">{user.rol.toUpperCase()}</span>
        <div className="materia-tag-perfil">{user.materia}</div>
      </div>
      
      <div className="upload-card">
        <h3>📂 Gestionar Guías Académicas</h3>
        <p>Sube material para tus estudiantes de Grado 10º</p>
        <div className="drop-zone">
          <p>Arrastra aquí tus archivos PDF o selecciona uno</p>
          <input type="file" className="file-hidden" />
        </div>
        <button className="btn-upload">PUBLICAR MATERIAL</button>
      </div>
    </section>
  );
}

export default PerfilProfesor;