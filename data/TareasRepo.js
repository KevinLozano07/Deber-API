let tareas = [
  {
    id: 1,
    nombre: "Tarea1",
    estaCompleta: true,
    fecha: new Date(2025, 6, 16)
  },
  {
    id: 2,
    nombre: "Tarea2",
    estaCompleta: false,
    fecha: new Date(2025, 6, 20)
  }
];

module.exports = {
  obtenerTodas: () => tareas,

  consultarPorId: (id) => {
    return tareas.find(t => t.id === id);
  },

  crearTarea: (tarea) => {
    const maxId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) : 0;
    tarea.id = maxId + 1;
    tareas.push(tarea);
    return tareas;
  },

  actualizarTarea: (id, request) => {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
      tarea.nombre = request.nombre;
      tarea.descripcion = request.descripcion;
    }
    return tareas;
  },

  eliminarTarea: (id) => {
    tareas = tareas.filter(t => t.id !== id);
    return tareas;
  }
};