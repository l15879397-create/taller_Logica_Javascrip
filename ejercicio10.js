const pagos = [
  { metodo: 'tarjeta', monto: 50000 },
  { metodo: 'efectivo', monto: 20000 },
  { metodo: 'tarjeta', monto: 75000 },
  { metodo: 'pse', monto: 100000 },
  { metodo: 'efectivo', monto: 15000 }
];

const totalesPorMetodo = pagos.reduce((acc, p) => {
  acc[p.metodo] = (acc[p.metodo] || 0) + p.monto;
  return acc;
}, {});
console.log(totalesPorMetodo);