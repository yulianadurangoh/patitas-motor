const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [{
    nombre: "Consultas", servicios: [{ nombre: "Consulta general", precio: 60000 },
    { nombre: "Consulta a domicilio", precio: 90000 }],
    subcategorias: [
      {
        nombre: "Especializada", servicios: [{ nombre: "Dermatología", precio: 110000 },
        { nombre: "Cardiología", precio: 130000 }], subcategorias: []
      }]
  },
  {
    nombre: "Cirugías", servicios: [], subcategorias: [{
      nombre: "Esterilización", servicios: [{ nombre: "Gata", precio: 280000 },
      { nombre: "Perra", precio: 350000 }], subcategorias: []
    },
    { nombre: "Limpieza dental", servicios: [{ nombre: "Con anestesia", precio: 150000 }], subcategorias: [] }]
  },
  {
    nombre: "Vacunas", servicios: [{ nombre: "Rabia", precio: 45000 },
    { nombre: "Triple felina", precio: 85000 }], subcategorias: []
  }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) total += contarServicios(sub);
  return total;
}

function listarCatalogo(categoria, nivel) {
  let resultado = `${"  ".repeat(nivel)}- ${categoria.nombre}\n`;
  for (const servicio of categoria.servicios) {
    resultado += `${"  ".repeat(nivel + 1)}* ${servicio.nombre} - $${servicio.precio}\n`;
  }
  for (const sub of categoria.subcategorias) {
    resultado += listarCatalogo(sub, nivel + 1);
  }
  return resultado;
}

function profundidad(categoria) {
  return 1 + Math.max(0, ...categoria.subcategorias.map(profundidad));
}

console.log(`Total de servicios: ${contarServicios(catalogo)}`);
console.log(`Profundidad del catálogo: ${profundidad(catalogo)}`);
console.log("Listado del catálogo:\n" + listarCatalogo(catalogo, 0));

catalogo.subcategorias[0].subcategorias.push({
  nombre: "Oftalmologia", servicios: [{ nombre: "Consulta oftalmologica", precio: 150000 }], subcategorias: []
});

console.log(`Total de servicios después de agregar Oftalmología: ${contarServicios(catalogo)}`);
console.log(`Profundidad del catálogo después de agregar Oftalmología: ${profundidad(catalogo)}`);
console.log("Listado del catálogo después de agregar Oftalmología:\n" + listarCatalogo(catalogo, 0));
