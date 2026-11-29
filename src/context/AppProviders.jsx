import { TemaProvider } from './TemaContext'
import { AuthProvider } from './AuthContext'
import { ProductosProvider } from './ProductosContext'
import { CarritoProvider } from './CarritoContext'
import { FavoritosProvider } from './FavoritosContext'

function AppProviders({ children }) {
  return (
    <TemaProvider>
      <AuthProvider>
        <ProductosProvider>
          <CarritoProvider>
            <FavoritosProvider>{children}</FavoritosProvider>
          </CarritoProvider>
        </ProductosProvider>
      </AuthProvider>
    </TemaProvider>
  )
}

export default AppProviders
