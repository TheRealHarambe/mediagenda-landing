function Features() {
  return (
    <section className="section features" id="funciones">
      <div className="section-title">
        <span className="tag">Características principales</span>
        <h2>Funciones diseñadas para ahorrar tiempo</h2>
        <p>Una plataforma clara, práctica y pensada para usuarios reales.</p>
      </div>

      <div className="features-grid">
        <article className="feature-card">
          <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80" />
          <div>
            <h3>Agenda inteligente</h3>
            <p>Organiza citas por médico, especialidad, fecha y disponibilidad.</p>
          </div>
        </article>

        <article className="feature-card">
          <img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80" />
          <div>
            <h3>Gestión de pacientes</h3>
            <p>Registra datos básicos, historial de visitas y estado de atención.</p>
          </div>
        </article>

        <article className="feature-card">
          <img src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=800&q=80" />
          <div>
            <h3>Recordatorios automáticos</h3>
            <p>Reduce ausencias enviando avisos previos a cada consulta.</p>
          </div>
        </article>

        <article className="feature-card">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" />
          <div>
            <h3>Panel administrativo</h3>
            <p>Visualiza métricas, citas pendientes y flujo diario de pacientes.</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Features