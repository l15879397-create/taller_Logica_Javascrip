const vendedores = [
  { nombre: 'Camila', totalVendido: 4500000 },
  { nombre: 'Andrés', totalVendido: 2800000 },
  { nombre: 'Sofía', totalVendido: 6200000 }
];

const vendedoresConComision = vendedores.map(v => ({
  ...v,
  comision: v.totalVendido * 0.08
}));

const totalComisiones = vendedoresConComision.reduce((acc, v) => acc + v.comision, 0);

console.log(vendedoresConComision);
console.log(totalComisiones);