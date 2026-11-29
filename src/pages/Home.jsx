import { Link } from 'react-router-dom'
import Hero from '../components/organisms/Hero'
import SeccionInfo from '../components/molecules/SeccionInfo'
import GaleriaProductos from '../components/organisms/GaleriaProductos'
import SeccionVideo from '../components/organisms/SeccionVideo'
import { useProductos } from '../context/ProductosContext'

function Home() {
  const { productos } = useProductos()
  const cilindros = productos.filter((p) => p.categoria === 'Cilindro').slice(0, 3)

  return (
    <main>
      <Hero />
      <SeccionInfo titulo="Quiénes somos">
        <p>
          Somos una empresa familiar ubicada en Chillán, Región de Ñuble. Contamos con 2 camiones de reparto y un equipo
          dedicado a que tu cilindro llegue el mismo día. Atendemos entre 80 y 120 pedidos diarios, tanto a hogares como
          a comercios de la zona.
        </p>
      </SeccionInfo>
      <SeccionInfo clase="seccion-productos" titulo="Nuestros cilindros">
        <p>Trabajamos con los tres formatos que más se usan en el hogar y el comercio.</p>
        <GaleriaProductos productos={cilindros} />
        <Link to="/productos" className="boton-cta">Ir al catálogo completo</Link>
      </SeccionInfo>
      <SeccionVideo />
    </main>
  )
}

export default Home
