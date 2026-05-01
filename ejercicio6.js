const inventario = [
  { nombre: 'Pan', stock: 12 },
  { nombre: 'Café', stock: 0 },
  { nombre: 'Azúcar', stock: 5 }
];

const hayAgotados = inventario.some(p => p.stock === 0);
console.log(hayAgotados); 