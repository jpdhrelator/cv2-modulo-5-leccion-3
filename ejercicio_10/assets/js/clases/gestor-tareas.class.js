import {Tarea} from './tarea.class.js'

export class GestorTareas {
    #tareas = new Map();    // id → Tarea
    #categorias = new Set();    // valores únicos

    agregar({ titulo, categoria, prioridad }) {
        const t = new Tarea({ titulo, categoria, prioridad });
        this.#tareas.set(t.id, t);
        this.#categorias.add(categoria);
        return t;
    }

    buscar(id)    { return this.#tareas.get(id); }
    buscarPorEstado(e)  { return [...this.#tareas.values()].filter(t => t.estado === e); }
    eliminar(id)  { this.#tareas.delete(id); }

    get categorias() { return [...this.#categorias]; }
    get stats() {
    return {
      total:       this.#tareas.size,
      pendientes:  this.buscarPorEstado('pendiente').length,
      enProgreso:  this.buscarPorEstado('progreso').length,
      completadas: this.buscarPorEstado('completada').length,
    };
  }
}