import SeccionInfo from '../components/molecules/SeccionInfo'
import FormularioContacto from '../components/organisms/FormularioContacto'

function Contacto() {
  return (
    <main>
      <SeccionInfo titulo="Contáctanos">
        <p>¿Tienes dudas sobre tu pedido o quieres cotizar despacho para tu negocio? Escríbenos y te respondemos a la brevedad.</p>
      </SeccionInfo>
      <section className="seccion-contacto">
        <div className="contacto-datos">
          <h3>Datos de contacto</h3>
          <ul className="lista-contacto">
            <li><strong>Dirección:</strong> Av. Ecuador 450, Chillán, Región de Ñuble</li>
            <li><strong>Teléfono:</strong> +56 9 1234 5678</li>
            <li><strong>Correo:</strong> contacto@gaselvolcan.cl</li>
            <li><strong>Horario:</strong> Lunes a sábado, 9:00 a 19:00 hrs</li>
          </ul>
        </div>
        <FormularioContacto />
      </section>
    </main>
  )
}

export default Contacto
