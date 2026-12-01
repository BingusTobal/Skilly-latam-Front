const INICIO_POR_TIPO = {
  admin: '/admin',
  profesional: '/profesional/servicios',
  organizacion: '/catalogo',
}

const PREFIJOS_PROTEGIDOS = [
  { prefijo: '/admin', tipo: 'admin' },
  { prefijo: '/profesional', tipo: 'profesional' },
]

export function destinoPorTipo(tipo) {
  return INICIO_POR_TIPO[tipo] || '/catalogo'
}

export function rutaPermitidaParaTipo(desde, tipo) {
  if (typeof desde !== 'string' || !desde.startsWith('/') || desde.startsWith('//')) {
    return false
  }

  const ruta = desde.split(/[?#]/)[0]
  if (/^\/mis-reservas(?:\/|$)/.test(ruta)) return tipo === 'organizacion'
  if (/^\/reserva\/[^/]+\/confirmar(?:\/|$)/.test(ruta)) {
    return tipo === 'organizacion'
  }

  const restringida = PREFIJOS_PROTEGIDOS.find(
    ({ prefijo }) => ruta === prefijo || ruta.startsWith(`${prefijo}/`),
  )

  return !restringida || restringida.tipo === tipo
}

export function destinoSeguro(desde, tipo) {
  return rutaPermitidaParaTipo(desde, tipo) ? desde : destinoPorTipo(tipo)
}
