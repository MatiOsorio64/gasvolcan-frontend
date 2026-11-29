import Boton from '../atoms/Boton'

function BotonFavorito({ activo, onClick }) {
  return (
    <Boton clase={`boton-favorito ${activo ? 'activo' : ''}`} onClick={onClick}>
      {activo ? '★ Guardado' : '☆ Favorito'}
    </Boton>
  )
}

export default BotonFavorito
