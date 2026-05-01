const pedidosEstado = [
  { id: 1, estado: 'pendiente' },
  { id: 2, estado: 'entregado' },
  { id: 3, estado: 'pendiente' },
  { id: 4, estado: 'cancelado' },
  { id: 5, estado: 'en_proceso' },
  { id: 6, estado: 'entregado' }
];

const conteoEstados = pedidosEstado.reduce((acc, p) => {
  acc[p.estado] = (acc[p.estado] || 0) + 1;
  return acc;
}, {});
console.log(conteoEstados);