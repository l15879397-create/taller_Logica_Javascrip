const clientesMail = [
  { nombre: 'Ana', correo: 'ana@mail.com' },
  { nombre: 'Luis', correo: 'luis@mail.com' }
];

const buscarCliente = (lista, correo) => 
  lista.find(c => c.correo === correo) || "Cliente no encontrado";

console.log(buscarCliente(clientesMail, 'ana@mail.com'));
console.log(buscarCliente(clientesMail, 'noexiste@mail.com'));