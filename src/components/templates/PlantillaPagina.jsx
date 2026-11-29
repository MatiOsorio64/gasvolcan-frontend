import { Outlet } from 'react-router-dom'
import Header from '../organisms/Header'
import Footer from '../organisms/Footer'
import { useAuth } from '../../context/AuthContext'
import { useCarrito } from '../../context/CarritoContext'
import { esAdmin } from '../../utils/permisos'

function PlantillaPagina() {
  const { usuario, logout } = useAuth()
  const { totalItems } = useCarrito()

  const itemsMenu = [
    { href: '/', label: 'Inicio' },
    { href: '/productos', label: 'Catálogo' },
    { href: '/carrito', label: 'Carrito', contador: totalItems },
    { href: '/seguimiento', label: 'Seguimiento de pedido' },
    { href: '/contacto', label: 'Contacto' },
    { href: '/pago', label: 'Método de pago' },
    ...(usuario
      ? [
          ...(esAdmin(usuario) ? [{ href: '/admin', label: 'Panel' }] : []),
          { href: '/perfil', label: 'Mi perfil' },
          { label: 'Salir', accion: logout },
        ]
      : [{ href: '/login', label: 'Iniciar sesión' }, { href: '/registro', label: 'Registrarse' }]),
  ]

  return (
    <>
      <Header titulo="Distribuidora de Gas El Volcán" eslogan="Gas licuado a domicilio en Chillán y comunas aledañas" itemsMenu={itemsMenu} />
      <Outlet />
      <Footer />
    </>
  )
}

export default PlantillaPagina