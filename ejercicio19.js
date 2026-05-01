const aplicarDescuento = (precio, porcentaje) => {
  const pctReal = Math.max(0, Math.min(50, porcentaje));
  return precio * (1 - (pctReal / 100));
};

console.log(aplicarDescuento(100000, 20)); 
console.log(aplicarDescuento(100000, 80)); 
console.log(aplicarDescuento(100000, -5)); 