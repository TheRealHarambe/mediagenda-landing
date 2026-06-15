function ProblemSolution() {
  return (
    <section className="section problem" id="solucion">
      <div className="section-title">
        <span className="tag">Problema / Solución</span>
        <h2>Menos caos administrativo, más atención al paciente</h2>
        <p>
          Muchas clínicas pierden tiempo por llamadas repetidas, pacientes que olvidan sus citas
          y registros desordenados. MediAgenda centraliza todo en una plataforma simple.
        </p>
      </div>

      <div className="problem-grid">
        <div className="problem-card bad">
          <h3>Antes</h3>
          <ul>
            <li>Agendas en papel o Excel.</li>
            <li>Pacientes olvidando sus horarios.</li>
            <li>Recepción saturada con llamadas.</li>
            <li>Información dispersa.</li>
          </ul>
        </div>

        <div className="problem-card good">
          <h3>Con MediAgenda</h3>
          <ul>
            <li>Reservas digitales centralizadas.</li>
            <li>Recordatorios automáticos.</li>
            <li>Panel de pacientes y doctores.</li>
            <li>Control rápido de citas del día.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ProblemSolution