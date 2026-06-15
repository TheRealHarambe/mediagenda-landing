function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="section-title">
        <span className="tag">Prueba social</span>
        <h2>Resultados esperados con MediAgenda</h2>
        <p>Clientes simulados que muestran el valor del sistema.</p>
      </div>

      <div className="stats-grid">
        <div>
          <strong>40%</strong>
          <p>menos ausencias a consultas</p>
        </div>

        <div>
          <strong>3x</strong>
          <p>más rapidez al organizar citas</p>
        </div>

        <div>
          <strong>24/7</strong>
          <p>registro disponible para pacientes</p>
        </div>
      </div>

      <div className="testimonial-card">
        <img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
          alt="Doctora usando plataforma"
        />

        <div>
          <p>
            “Con MediAgenda podemos visualizar las citas del día y evitar confusiones
            en recepción. La experiencia para pacientes se siente más ordenada.”
          </p>
          <h4>Dra. Camila Rojas</h4>
          <span>Clínica Salud Integral</span>
        </div>
      </div>
    </section>
  )
}

export default Testimonials