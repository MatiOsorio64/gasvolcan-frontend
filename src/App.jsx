import { Routes, Route } from 'react-router-dom'
import './estilos.css'
import './estilos-react.css'
import PlantillaPagina from './components/templates/PlantillaPagina'
import RutaPrivada from './routes/RutaPrivada'
import { ROLES } from './utils/permisos'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Producto from './pages/Producto'
import Carrito from './pages/Carrito'
import Seguimiento from './pages/Seguimiento'
import Contacto from './pages/Contacto'
import MetodoPago from './pages/MetodoPago'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Admin from './pages/Admin'
import Perfil from './pages/Perfil'
import Error404 from './pages/Error404'

function App() {
  return (
    <Routes>
      <Route element={<PlantillaPagina />}>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Todo el sitio requiere sesión iniciada */}
        <Route element={<RutaPrivada />}>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:id" element={<Producto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/seguimiento" element={<Seguimiento />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/pago" element={<MetodoPago />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route>

        {/* Requiere ser administrador */}
        <Route element={<RutaPrivada rol={ROLES.ADMIN} />}>
          <Route path="/admin" element={<Admin />} />
        </Route>

<Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  )
}

export default App
