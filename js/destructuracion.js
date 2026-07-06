const producto = {
  id: "PROD-10",
  precio: 29.99,
  nombre: "Teclado Mecánico",
  marca: "Logitech",
  stock: 15
};

// CORRECCIÓN: Usamos 'producto' en lugar de 'configuracion'
const { id, precio, ...detalles } = producto;

console.log(id, precio); 
console.log(detalles);