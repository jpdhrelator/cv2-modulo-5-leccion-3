import {GestorTareas} from './clases/gestor-tareas.class.js'
import {render} from './ui/render.js'


const gestor = new GestorTareas();
const tareasIniciales=[
  { titulo: 'Repasar selectores DOM',     categoria: 'estudio',  prioridad: 'alta'  },
  { titulo: 'Terminar ejercicio onSubmit',  categoria: 'tarea',    prioridad: 'media' },
  { titulo: 'Preparar presentación L3',    categoria: 'proyecto', prioridad: 'alta'  },
];

tareasIniciales.forEach(d => gestor.agregar(d));


document.getElementById('kb-btn').addEventListener('click', (gestor) => {
    const input = document.getElementById('kb-t');
    const titulo = input.value.trim();
    if (!titulo) return;
    const categoria = document.getElementById('kb-c').value;
    const prioridad = document.getElementById('kb-p').value;
    const t = gestor.agregarTarea({ titulo, categoria, prioridad });
    console.log(`✅ #${t.id} "${t.titulo}" [${categoria}/${prioridad}]`);
    console.log('Categorías únicas en Set:', gestor.categorias);
    input.value = '';
    render();
});
render(gestor);