const comprasPuntos = [50000, 125000, 250000, 450000, 180000];


const puntos = comprasPuntos.map(monto => {
  const factorBonus = 1 + (monto > 200000);
  return (monto / 1000) * factorBonus;
});
console.log(puntos);