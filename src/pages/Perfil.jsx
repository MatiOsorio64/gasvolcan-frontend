import { Link, useNavigate } from 'react-router-dom'
import SeccionInfo from '../components/molecules/SeccionInfo'
import Boton from '../components/atoms/Boton'
import { useAuth } from '../context/AuthContext'
import { useFavoritos } from '../context/FavoritosContext'
import { useProductos } from '../context/ProductosContext'
import { useCarrito } from '../context/CarritoContext'

function Perfil() {
  const { usuario, logout } = useAuth()
  const { favoritos } = useFavoritos()
  const { productos } = useProductos()
  const { totalItems } = useCarrito()
  const navigate = useNavigate()
  const favs = productos.filter((p) => favoritos.includes(p.id))

  return (
    <main>
      <SeccionInfo titulo="Mi perfil">
        <ul className="lista-contacto">
          <li><strong>Nombre:</strong> {usuario.nombre}</li>
          <li><strong>Correo:</strong> {usuario.correo}</li>
          <li><strong>Teléfono:</strong> {usuario.telefono || 'No registrado'}</li>
          <li><strong>Dirección de despacho:</strong> {usuario.direccion ? `${usuario.direccion}, ${usuario.comuna}` : 'No registrada'}</li>
          <li><strong>Rol:</strong> {usuario.rol}</li>
          <li><strong>Productos en tu carrito:</strong> {totalItems}</li>
        </ul>
        <p><Boton onClick={() => { logout(); navigate('/login') }}>Cerrar sesión</Boton></p>
      </SeccionInfo>
      <SeccionInfo titulo="Mis favoritos">
        {favs.length === 0 ? <p>Aún no has guardado productos favoritos. Ve al <Link to="/productos">catálogo</Link>.</p>
          : <ul className="lista-contacto">{favs.map((p) => <li key={p.id}>{p.nombre}</li>)}</ul>}
      </SeccionInfo>
    </main>
  )
}

export default Perfil
