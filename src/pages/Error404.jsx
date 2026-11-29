import { Link } from 'react-router-dom'
import SeccionInfo from '../components/molecules/SeccionInfo'

function Error404() {
  return (
    <main>
      <SeccionInfo titulo="Error 404 - Página no encontrada">
        <p>La página que buscas no existe o fue movida.</p>
        <Link to="/" className="boton-cta">Volver al inicio</Link>
      </SeccionInfo>
    </main>
  )
}

export default Error404
