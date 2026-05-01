const pedidosAnidados = [
  { idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
  { idPedido: 11, productos: [{ nombre: 'C' }] }
];

const productosPlanos = pedidosAnidados.reduce((acc, p) => acc.concat(p.productos), []);
console.log(productosPlanos);