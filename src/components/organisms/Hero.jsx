import { Link } from 'react-router-dom'
import imgCamion from '../../assets/img/caminRepartAbas.jpg'

function Hero() {
  return (
    <section className="descripcion">
      <div className="descripcion-texto">
        <h2>Gas a tu puerta, sin hacer una sola llamada</h2>
        <p>
          Desde 1998 abastecemos de gas licuado a familias y negocios de Chillán. Hoy damos el salto a la venta en línea:
          pide tu cilindro desde el celular o el computador y sigue el estado de tu entrega en tiempo real, sin esperar
          horas al teléfono.
        </p>
        <Link to="/productos" className="boton-cta">Ver catálogo de cilindros</Link>
      </div>
      <img src={imgCamion} alt="Camión de reparto de la Distribuidora de Gas El Volcán" className="descripcion-img" />
    </section>
  )
}

export default Hero
