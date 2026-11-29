import { createContext, useContext, useState } from 'react'

const FavoritosContext = createContext(null)

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]) 

  const alternarFavorito = (id) =>
    setFavoritos((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))

  const esFavorito = (id) => favoritos.includes(id)

  return <FavoritosContext.Provider value={{ favoritos, alternarFavorito, esFavorito }}>{children}</FavoritosContext.Provider>
}

export const useFavoritos = () => useContext(FavoritosContext)
