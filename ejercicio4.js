const ventas = [450000, 620000, 300000, 510000, 790000, 680000, 400000];

const promedio = Math.round(ventas.reduce((acc, v) => acc + v, 0) / ventas.length);
console.log(promedio);