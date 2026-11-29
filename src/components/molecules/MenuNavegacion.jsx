import { Link } from 'react-router-dom'
import ContadorCarrito from '../atoms/ContadorCarrito'

function MenuNavegacion({ items, abierto, onNavegar }) {
  return (
    <nav className={abierto ? 'abierto' : ''}>
      <ul className="menu-superior">
        {items.map((item) => (
          <li key={item.label}>
            {item.accion ? (
              <button type="button" className="enlace-boton" onClick={() => { item.accion(); onNavegar?.() }}>{item.label}</button>
            ) : (
              <Link to={item.href} onClick={onNavegar}>
                {item.label} {item.contador > 0 && <ContadorCarrito cantidad={item.contador} />}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default MenuNavegacion
