class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  hayStock() {
    return this.stock > 0;
  }

  vender(cantidad) {
    this.stock = Math.max(0, this.stock - cantidad);
  }

  precioFinal(porcentaje) {
    const pct = Math.min(50, porcentaje);
    return this.precio * (1 - (pct / 100));
  }
}

const miProd = new Producto("Laptop", 2000000, 10);
console.log(miProd.hayStock()); 
miProd.vender(15);
console.log(miProd.stock); 
console.log(miProd.precioFinal(70));
```[cite: 1]