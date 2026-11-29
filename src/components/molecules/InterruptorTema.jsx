import Boton from '../atoms/Boton'
import { useTema } from '../../context/TemaContext'

function InterruptorTema() {
  const { tema, alternarTema } = useTema()
  return (
    <Boton clase="boton-tema" onClick={alternarTema} aria-label="Cambiar tema">
      {tema === 'claro' ? '🌙 Modo oscuro' : '☀️ Modo claro'}
    </Boton>
  )
}

export default InterruptorTema
