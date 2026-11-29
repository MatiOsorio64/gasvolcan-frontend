import { useState } from 'react'
import SeccionInfo from '../components/molecules/SeccionInfo'
import MensajeGeneral from '../components/atoms/MensajeGeneral'
import FormularioProducto from '../components/organisms/FormularioProducto'
import TablaProductosAdmin from '../components/organisms/TablaProductosAdmin'
import { mensajeError } from '../services/api'
import { useProductos } from '../context/ProductosContext'

function Admin() {
  const { productos, crear, actualizar, eliminar } = useProductos()
  const [editando, setEditando] = useState(null)
  const [aviso, setAviso] = useState('')
  const [error, setError] = useState('')

  const guardar = async (datos) => {
    try {
      if (editando) { await actualizar(editando.id, datos); setAviso(`Producto "${datos.nombre}" actualizado.`); setEditando(null) }
      else { await crear(datos); setAviso(`Producto "${datos.nombre}" agregado al catálogo.`) }
      setError('')
    } catch (e) { setAviso(''); setError(mensajeError(e)) }
  }

  const borrar = async (id) => {
    try {
      await eliminar(id)
      if (editando?.id === id) setEditando(null)
      setAviso('Producto eliminado.')
      setError('')
    } catch (e) { setAviso(''); setError(mensajeError(e)) }
  }

  return (
    <main>
      <SeccionInfo titulo="Panel de control">
        <p>Administra el catálogo de productos. Los cambios se guardan en la base de datos.</p>
      </SeccionInfo>
      <SeccionInfo clase="seccion-seguimiento">
        <div className="panel-admin">
          <h3>{editando ? 'Editar producto' : 'Registrar producto'}</h3>
          {aviso && <MensajeGeneral tipo="exito">{aviso}</MensajeGeneral>}
          {error && <MensajeGeneral tipo="error">{error}</MensajeGeneral>}
          <FormularioProducto key={editando?.id ?? 'nuevo'} productoEditar={editando} onGuardar={guardar} onCancelar={() => setEditando(null)} />
        </div>
      </SeccionInfo>
      <SeccionInfo>
        <h3>Productos del catálogo ({productos.length})</h3>
        <TablaProductosAdmin productos={productos} onEditar={setEditando} onEliminar={borrar} />
      </SeccionInfo>
    </main>
  )
}

export default Admin
