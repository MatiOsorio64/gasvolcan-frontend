import Boton from '../atoms/Boton'

function FiltroCategorias({ opciones, seleccionada, onSeleccionar }) {
  return (
    <div className="filtros">
      {opciones.map((c) => (
        <Boton key={c} clase={`boton-filtro ${seleccionada === c ? 'activo' : ''}`} onClick={() => onSeleccionar(c)}>
          {c}
        </Boton>
      ))}
    </div>
  )
}

export default FiltroCategorias
