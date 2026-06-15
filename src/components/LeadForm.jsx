import { useState } from 'react'

function LeadForm() {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    clinica: ''
  })

  const [errors, setErrors] = useState({})
  const [showModal, setShowModal] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!form.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio'
    }

    if (!form.correo.trim()) {
      newErrors.correo = 'El correo es obligatorio'
    } else if (!/\S+@\S+\.\S+/.test(form.correo)) {
      newErrors.correo = 'Ingresa un correo válido'
    }

    if (!form.clinica.trim()) {
      newErrors.clinica = 'El nombre de la clínica es obligatorio'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setShowModal(true)
      setForm({
        nombre: '',
        correo: '',
        clinica: ''
      })
    }
  }

  return (
    <section className="section lead" id="registro">
      <div className="lead-content">
        <span className="tag">Registro</span>
        <h2>Empieza a ordenar tu clínica desde hoy</h2>
        <p>Deja tus datos para simular una prueba gratuita de MediAgenda.</p>

        <img
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
          alt="Registro digital de pacientes"
        />
      </div>

      <form className="lead-form" onSubmit={handleSubmit}>
        <label>
          Nombre completo
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej. Sebastian Maldonado"
          />
          {errors.nombre && <span className="error">{errors.nombre}</span>}
        </label>

        <label>
          Correo electrónico
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            placeholder="ejemplo@gmail.com"
          />
          {errors.correo && <span className="error">{errors.correo}</span>}
        </label>

        <label>
          Nombre de la clínica
          <input
            type="text"
            name="clinica"
            value={form.clinica}
            onChange={handleChange}
            placeholder="Ej. Clínica Central"
          />
          {errors.clinica && <span className="error">{errors.clinica}</span>}
        </label>

        <button type="submit">Solicitar prueba gratis</button>
      </form>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=700&q=80"
              alt="Registro exitoso"
            />
            <h3>¡Registro simulado exitoso!</h3>
            <p>Gracias por interesarte en MediAgenda. Pronto recibirás más información.</p>
            <button onClick={() => setShowModal(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default LeadForm