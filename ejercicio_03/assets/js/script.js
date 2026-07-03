const container= document.querySelector("#container")

const p = document.createElement('p');
p.textContent='Soy un párrafo que cambia de estilo';

container.appendChild(p);

setTimeout(()=>p.classList.add('destacado'),2000);
setTimeout(()=>p.classList.toggle('destacado2'),4000);
setTimeout(()=>p.classList.toggle('destacado2'),8000);
setTimeout(()=>p.classList.replace('destacado','destacado3'),12000);