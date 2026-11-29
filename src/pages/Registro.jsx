import { Link } from 'react-router-dom'
import TarjetaFormulario from '../components/molecules/TarjetaFormulario'
import FormularioRegistro from '../components/organisms/FormularioRegistro'

function Registro() {
  return (
    <main>
      <TarjetaFormulario
        ancha
        titulo="Crear cuenta"
        subtitulo="Regístrate para pedir tu gas y hacer seguimiento de tus entregas."
        enlaces={<><p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p><p><Link to="/">← Volver a la página principal</Link></p></>}
      >
        <FormularioRegistro />
      </TarjetaFormulario>
    </main>
  )
}

export default Registro
