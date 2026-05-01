const productosCat = [
  { nombre: 'Manzana', categoria: 'Frutas' },
  { nombre: 'Zanahoria', categoria: 'Verduras' },
  { nombre: 'Pera', categoria: 'Frutas' },
  { nombre: 'Lechuga', categoria: 'Verduras' }
];

const agrupados = productosCat.reduce((acc, p) => {
  acc[p.categoria] = (acc[p.categoria] || []).concat(p);
  return acc;
}, {});
console.log(agrupados);