import { Tarea } from '../clases/tarea.class.js';
export const render = (gestor) => {

    const { total, pendientes, enProgreso, completadas } = gestor.stats;


    const kbStats = document.querySelector('#kb-stats');
    console.log(kbStats);

    kbStats.innerHTML = `
            <div class="stat"><b>${total}</b>Total</div>
            <div class="stat"><b style="color:#fbbf24">${pendientes}</b>Pendientes</div>
            <div class="stat"><b style="color:#a78bfa">${enProgreso}</b>En progreso</div>
            <div class="stat"><b style="color:#34d399">${completadas}</b>✅ Listas</div>
        `;

    // Columnas Kanban — array de objetos con destructuring en forEach
    const columnas = [
        { estado: 'pendiente', titulo: '⏳ Pendiente', accion: '→ Iniciar' },
        { estado: 'progreso', titulo: '🔄 En progreso', accion: '→ Completar' },
        { estado: 'completada', titulo: '✅ Completada', accion: null },
    ];
    const kbCols = document.getElementById('kb-cols');
    kbCols.innerHTML = columnas.map(({ estado, titulo, accion }) => {
        const tareas = gestor.buscarPorEstado(estado);
        const cards = (tareas.length === 0) ?
            `<div class="empty">Sin tareas</div>`
            : tareas.map(t => `
                            <div class="card">
                                <div class="card-title">${t.titulo}</div>
                                <div class="card-meta">
                                <span class="tag">${t.categoria}</span>
                                <span class="tag" style="color:${Tarea.COLOR[t.prioridad]}">${t.prioridad}</span>
                                </div>
                                <div class="btns">
                                ${accion ? `<button class="b-av"  data-id="${t.id}">${accion}</button>` : ''}
                                <button class="b-del" data-id="${t.id}">✕</button>
                                </div>
                            </div>`).join('');
        return `<div class="col"><div class="col-h">${titulo} (${tareas.length})</div>${cards}</div>`;
    }).join('');

    document.querySelectorAll('.b-av').forEach(b => b.addEventListener('click', () => {
        const t = gestor.buscar(Number(b.dataset.id));
        t?.avanzar();
        console.log(`↗ #${t?.id} → ${t?.estado}`);
        render(gestor);
    }));
    document.querySelectorAll('.b-del').forEach(b => b.addEventListener('click', () => {
        const id = Number(b.dataset.id);
        console.log(`🗑 Eliminada: "${gestor.buscar(id)?.titulo}"`);
        gestor.eliminar(id);
        render(gestor);
    }));
}



