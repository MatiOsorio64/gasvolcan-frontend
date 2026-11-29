import SeccionInfo from '../molecules/SeccionInfo'

function SeccionVideo() {
  return (
    <SeccionInfo clase="seccion-video" titulo="Así trabajamos">
      <p>Conoce cómo llega tu pedido, desde la bodega hasta la puerta de tu casa.</p>
      <video controls width="1000">
        <source src="/videos/reparto.mp4" type="video/mp4" />
        Tu navegador no soporta el elemento de video.
      </video>
    </SeccionInfo>
  )
}

export default SeccionVideo
