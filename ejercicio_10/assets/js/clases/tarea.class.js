export class Tarea{
  static #nextId = 1;
  #id; 
  #estado;
  static FLUJO = { pendiente: 'progreso', progreso: 'completada' };
  static COLOR  = { alta: '#f87171', media: '#fbbf24', baja: '#34d399' };

  constructor({ titulo, categoria = 'general', prioridad = 'media' }){
    this.#id     = Tarea.#nextId++;
    this.#estado = 'pendiente';
    this.titulo=titulo;
    this.categoria=categoria;
    this.prioridad=prioridad;
  }

  get id()     { return this.#id; }
  get estado() { return this.#estado; }

  avanzar() {
    if (Tarea.FLUJO[this.#estado]) {
        this.#estado = Tarea.FLUJO[this.#estado]
    };
    return this;
  }
}