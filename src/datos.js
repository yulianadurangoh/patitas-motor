export const atenciones = [
  { mascota: "Lola (gata)", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola (gata)", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola (gata)", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
  { mascota: "Toby (perro)", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby (perro)", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby (perro)", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Mía (gata)", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía (gata)", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
];


export const turnos = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

export const servicios = [
  { padre: "Patitas", nombre: "Consultas" },
  { padre: "Consultas", nombre: "Consulta general", precio: 50000 },
  { padre: "Consultas", nombre: "Consulta de urgencia", precio: 120000 },
  { padre: "Patitas", nombre: "Prevención" },
  { padre: "Prevención", nombre: "Paquete cachorro", descuento: 0.1 },
  { padre: "Paquete cachorro", nombre: "Vacuna anual", precio: 85000 },
  { padre: "Paquete cachorro", nombre: "Desparasitación", precio: 35000 },
  { padre: "Paquete cachorro", nombre: "Control de peso", precio: 40000 },
  { padre: "Patitas", nombre: "Cirugía" },
  { padre: "Cirugía", nombre: "Paquete esterilización", descuento: 0.15 },
  { padre: "Paquete esterilización", nombre: "Esterilización", precio: 280000 },
  { padre: "Paquete esterilización", nombre: "Control posquirúrgico", precio: 30000 },
  { padre: "Paquete esterilización", nombre: "Retiro de puntos", precio: 20000 },
  { padre: "Patitas", nombre: "Estética" },
  { padre: "Estética", nombre: "Baño", precio: 45000 },
  { padre: "Estética", nombre: "Corte de uñas", precio: 20000 },
  { padre: "Estética", nombre: "Limpieza dental", precio: 150000 },
];
