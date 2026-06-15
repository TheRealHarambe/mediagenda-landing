function Pricing() {
  return (
    <section className="section pricing" id="precios">
      <div className="section-title">
        <span className="tag">Planes</span>
        <h2>Precios simples y transparentes</h2>
        <p>Elige el plan que mejor se adapte a tu clínica.</p>
      </div>

      <div className="pricing-grid">
        <div className="pricing-card">
          <h3>Básico</h3>
          <h2>$9</h2>
          <p>por mes</p>

          <ul>
            <li>Hasta 2 médicos</li>
            <li>Agenda digital</li>
            <li>Recordatorios</li>
          </ul>

          <button>Seleccionar</button>
        </div>

        <div className="pricing-card featured">
          <h3>Profesional</h3>
          <h2>$29</h2>
          <p>por mes</p>

          <ul>
            <li>Hasta 10 médicos</li>
            <li>Panel administrativo</li>
            <li>Estadísticas</li>
          </ul>

          <button>Seleccionar</button>
        </div>

        <div className="pricing-card">
          <h3>Enterprise</h3>
          <h2>$99</h2>
          <p>por mes</p>

          <ul>
            <li>Médicos ilimitados</li>
            <li>Soporte prioritario</li>
            <li>Personalización</li>
          </ul>

          <button>Seleccionar</button>
        </div>
      </div>
    </section>
  )
}

export default Pricing