import { useState, useEffect } from 'react';
import './css/App.css';

function App() {
  const [updateStatus, setUpdateStatus] = useState('');

  // Aquí escucharemos los eventos que nos mande el proceso principal de Electron
  useEffect(() => {
    // Si existe la API de electron (window.electron), escuchamos
    if (window.electron) {
      window.electron.ipcRenderer.on('update-message', (event, message) => {
        console.log('Mensaje de actualización:', message);
        setUpdateStatus(message);
      });
    }
  }, []);

  return (
    <div className="portfolio-container">
      <header className="hero">
        <div className="avatar">NA</div>
        <h1>Neo A. Rquitect</h1>
        <p>Diseñador de Realidades | Viajero del Metaverso</p>
      </header>

      <section className="bio">
        <h2>Sobre mí</h2>
        <p>
          Hola, soy Neo. No construyo casas, construyo universos. Desde jardines flotantes en
          gravedad cero hasta oficinas subacuáticas en Júpiter. Si puedes soñarlo, puedo
          renderizarlo.
        </p>
      </section>

      <section className="projects">
        <div className="card"> Proyecto Alpha: Ciudad Neón</div>
        <div className="card"> Proyecto Beta: El Bosque de Cristal</div>
      </section>

      {/* Aquí aparecerá la notificación mágica cuando detectemos actualización */}
      {updateStatus && <div className="update-notification">🔔 {updateStatus}</div>}

      <footer className="footer">
        <p>v{window.api?.version || '1.0.0'} - Sistema Operativo: Electron</p>
      </footer>
    </div>
  );
}

export default App;
