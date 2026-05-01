const catalogo = [
  { id: 1, nombre: 'Silla', precio: 150000 },
  { id: 2, nombre: 'Mesa', precio: 350000 }
];

const catalogoConIva = catalogo.map(prod => ({
  ...prod,
  precioConIva: prod.precio * 1.19
}));
console.log(catalogoConIva);