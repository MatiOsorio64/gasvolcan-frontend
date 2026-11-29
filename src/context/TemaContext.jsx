import { createContext, useContext, useEffect, useState } from 'react'

const TemaContext = createContext(null)

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(() => localStorage.getItem('tema') || 'claro')

  useEffect(() => {
    document.body.dataset.tema = tema
    localStorage.setItem('tema', tema)
  }, [tema])

  const alternarTema = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'))

  return <TemaContext.Provider value={{ tema, alternarTema }}>{children}</TemaContext.Provider>
}

export const useTema = () => useContext(TemaContext)
