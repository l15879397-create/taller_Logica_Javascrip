const clientes = [
  { nombre: 'Ana', totalCompras: 1500000 },
  { nombre: 'Luis', totalCompras: 800000 },
  { nombre: 'Marta', totalCompras: 2300000 }
];

const saludosVip = clientes
  .filter(c => c.totalCompras > 1000000)
  .map(c => `Hola ${c.nombre}, gracias por ser cliente VIP`);
console.log(saludosVip);