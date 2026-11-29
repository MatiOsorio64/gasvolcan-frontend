import { useState } from 'react'
import MenuNavegacion from '../molecules/MenuNavegacion'
import InterruptorTema from '../molecules/InterruptorTema'

function Header({ titulo, eslogan, itemsMenu }) {
  const [menuAbierto, setMenuAbierto] = useState(false) 
  
  const itemsVisibles = itemsMenu.filter(
    (item) => item.ruta !== '/admin' || esAdmin(usuario)
  )

  return (
    <header className="encabezado">
      <div className="logo">
        <span className="icono-logo">🔥</span>
        <div>
          <h1>{titulo}</h1>
          <p className="eslogan">{eslogan}</p>
        </div>
      </div>
      <div className="barra-herramientas">
        <button type="button" className="boton-hamburguesa" aria-label="Abrir menú" onClick={() => setMenuAbierto(!menuAbierto)}>☰ Menú</button>
        <InterruptorTema />
      </div>
      <MenuNavegacion items={itemsMenu} abierto={menuAbierto} onNavegar={() => setMenuAbierto(false)} />
    </header>
  )
}

export default Header
