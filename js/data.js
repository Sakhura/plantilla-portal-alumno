/**
 * data.js
 * ------------------------------------------------------------------
 * Acá va TODO tu contenido: proyectos, habilidades y experiencia.
 * El HTML no tiene texto fijo — arma la página leyendo estos
 * arreglos, así puedes agregar o editar algo sin tocar ningún .html.
 *
 * Reemplaza los datos de ejemplo por los tuyos. Si más adelante
 * conectas un backend real (ver portafolio_conexionBD_java o
 * portafolio_conexionBD_php en D:\repos\educativos\), este mismo
 * arreglo pasa a vivir en una tabla de base de datos.
 * ------------------------------------------------------------------
 */

const PROYECTOS = [
  {
    id: 1,
    nombre: "Nombre del Proyecto 1",
    ruta: "/proyecto-1",
    descripcion:
      "Describe en 1-2 frases qué hace este proyecto y qué problema resuelve.",
    stack: ["HTML", "CSS", "JavaScript"],
    anio: 2026,
    repo: "https://github.com/tu-usuario/tu-proyecto-1",
  },
  {
    id: 2,
    nombre: "Nombre del Proyecto 2",
    ruta: "/proyecto-2",
    descripcion: "Otro proyecto destacado — reemplaza con tu propio contenido.",
    stack: ["PHP", "MySQL"],
    anio: 2026,
    repo: "https://github.com/tu-usuario/tu-proyecto-2",
  },
  {
    id: 3,
    nombre: "Nombre del Proyecto 3",
    ruta: "/proyecto-3",
    descripcion: "Agrega tantos proyectos como necesites — solo copia un objeto más.",
    stack: ["Java"],
    anio: 2025,
    repo: "https://github.com/tu-usuario/tu-proyecto-3",
  },
];

const HABILIDADES = [
  { nombre: "HTML / CSS", nivel: 80 },
  { nombre: "JavaScript", nivel: 70 },
  { nombre: "Cambia esto por tus tecnologías", nivel: 60 },
];

const EXPERIENCIA = [
  {
    hash: "0000000",
    branch: "main",
    fecha: "2026 — actualidad",
    titulo: "Título del cargo o hito",
    empresa: "Empresa / institución",
    detalle: "Describe brevemente qué hiciste ahí.",
  },
  {
    hash: "0000001",
    branch: "formacion",
    fecha: "2024 — 2026",
    titulo: "Otro hito (estudios, práctica, proyecto destacado)",
    empresa: "Institución",
    detalle: "Un par de líneas de contexto.",
  },
];
