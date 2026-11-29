import { Link, useLocation, useNavigate } from 'react-router-dom'
import TarjetaFormulario from '../components/molecules/TarjetaFormulario'
import FormularioLogin from '../components/organisms/FormularioLogin'

function Login() {
  const navigate = useNavigate()
  const destino = useLocation().state?.desde || '/'

  return (
    <main>
      <TarjetaFormulario
        titulo="Iniciar sesión"
        subtitulo="Ingresa tus datos para acceder a tu cuenta."
        enlaces={<><p>¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p><p><Link to="/">← Volver a la página principal</Link></p></>}
      >
        <p className="nota-demo">Demo: admin@duocuc.cl / admin1234 · cliente@gmail.com / cliente123</p>
        <FormularioLogin onExito={() => navigate(destino, { replace: true })} />
      </TarjetaFormulario>
    </main>
  )
}

export default Login
