import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'
import { destinoPorTipo } from '../lib/rutas'

export default function RutaProtegida({ tipos }) {
  const { usuario, cargando } = useAuth()
  const location = useLocation()

  if (cargando) {
    return <p className="p-8 text-center text-sm text-gray-500">Cargando…</p>
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  }

  if (tipos && !tipos.includes(usuario.tipo)) {
    return <Navigate to={destinoPorTipo(usuario.tipo)} replace />
  }

  return <Outlet />
}