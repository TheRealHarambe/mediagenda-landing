function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="tag">Software SaaS para clínicas modernas</span>
        <h1>Gestiona citas médicas sin llamadas perdidas ni agendas desordenadas</h1>
        <p>
          MediAgenda ayuda a clínicas y consultorios a organizar pacientes,
          horarios, recordatorios y reservas desde una sola plataforma digital.
        </p>

        <div className="hero-actions">
          <a href="#registro" className="primary-button">Inicia tu prueba gratis</a>
          <a href="#funciones" className="secondary-button">Ver funciones</a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
          alt="Profesional médico usando sistema digital"
        />
      </div>
    </section>
  )
}

export default Hero