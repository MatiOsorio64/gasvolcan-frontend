import { useState } from 'react'
import SeccionInfo from '../components/molecules/SeccionInfo'
import FiltroCategorias from '../components/molecules/FiltroCategorias'
import BuscadorProductos from '../components/molecules/BuscadorProductos'
import GaleriaProductos from '../components/organisms/GaleriaProductos'
import MensajeGeneral from '../components/atoms/MensajeGeneral'
import { useProductos } from '../context/ProductosContext'

function Productos() {
  const { productos, cargando, error } = useProductos()
  const [filtro, setFiltro] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')

  const lista = productos
    .filter((p) => filtro === 'Todos' || p.categoria === filtro)
    .filter((p) => p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()))

  return (
    <main>
      <SeccionInfo clase="seccion-titulo" titulo="Nuestros productos">
        <p>Elige el cilindro o accesorio que necesitas. Todos nuestros productos se despachan el mismo día dentro de Chillán y comunas aledañas.</p>
      </SeccionInfo>
      <SeccionInfo clase="seccion-productos">
        <FiltroCategorias opciones={['Todos', 'Cilindro', 'Accesorio']} seleccionada={filtro} onSeleccionar={setFiltro} />
        <BuscadorProductos valor={busqueda} onCambiar={setBusqueda} />
        {error && <MensajeGeneral tipo="error">{error}</MensajeGeneral>}
        {cargando && !error && <p>Cargando productos...</p>}
        <GaleriaProductos productos={lista} />
      </SeccionInfo>
    </main>
  )
}

export default Productos
