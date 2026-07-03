const container= document.querySelector("#container")

const btn = document.createElement('button');
btn.textContent = 'Haz clic aquí';
btn.style.cssText = 'padding:10px 20px; background:#5b8af0; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:14px;';
container.appendChild(btn);

const contadorEl = document.createElement('p');
contadorEl.textContent = 'Clics: 0';
contadorEl.style.color = '#f0c040';
container.appendChild(contadorEl);
let contador = 0;


btn.addEventListener('click',()=>{
  contador++;
  contadorEl.textContent = `Clics: ${contador}`;
  btn.style.background = contador % 2 === 0 ? '#5b8af0' : '#a78bfa';
     console.log(`Clic número ${contador}`);
});