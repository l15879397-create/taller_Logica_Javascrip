const carritoDesc = [
  { nombre: 'Vaso', precio: 2000, cantidad: 10 },
  { nombre: 'Plato', precio: 5000, cantidad: 3 }
];

const totalConDescuento = carritoDesc.reduce((acc, p) => {
  const factorDescuento = 1 - ((p.cantidad > 5) * 0.15);
  return acc + (p.precio * factorDescuento * p.cantidad);
}, 0);
console.log(totalConDescuento);