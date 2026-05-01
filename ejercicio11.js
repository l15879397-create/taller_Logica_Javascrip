const filtrarPorRango = (catalogo, min, max) => catalogo
  .filter(p => p.precio >= min && p.precio <= max)
  .sort((a, b) => a.precio - b.precio);

console.log(filtrarPorRango([{ nombre: 'A', precio: 10 }, { nombre: 'B', precio: 5 }], 1, 100));