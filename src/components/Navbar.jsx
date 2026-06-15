
function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">MediAgenda</div>

      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#solucion">Solución</a>
        <a href="#funciones">Funciones</a>
        <a href="#precios">Precios</a>
        <a href="#registro" className="nav-button">Registrarse</a>
      </nav>
    </header>
  )
}

export default Navbar