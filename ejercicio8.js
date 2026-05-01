const catalogoCaro = [
  { nombre: 'Mouse', precio: 45000 },
  { nombre: 'Teclado', precio: 120000 },
  { nombre: 'Audífonos', precio: 85000 }
];

const masCaro = catalogoCaro.reduce((max, p) => (p.precio > max.precio) && p || max);
console.log(masCaro); 