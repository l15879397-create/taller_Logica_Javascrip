const validarPedido = (pedido) => pedido.every(p => p.cantidad > 0);

console.log(validarPedido([{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }])); // true
console.log(validarPedido([{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }])); // false