const container= document.querySelector("#container")
const MAX = 50;
const textarea = document.createElement('textarea');
textarea.placeholder = `Máximo ${MAX} caracteres...`;
textarea.style.cssText = 'width:100%; height:70px; padding:8px; background:#0d1117; color:#e2e8f0; border:1px solid #2d3149; border-radius:4px; font-size:13px; resize:none;';

const contador = document.createElement('div');
contador.textContent = `0 / ${MAX}`;
contador.style.cssText = 'font-size:11px; color:#94a3b8; text-align:right; margin-top:4px;';


textarea.addEventListener('keyup',()=>{
  const len = textarea.value.length;
  if (len > MAX) textarea.value = textarea.value.slice(0, MAX);
  contador.textContent = `${Math.min(len, MAX)} / ${MAX}`;
  contador.style.color = len >= MAX ? '#f87171' : '#94a3b8';
});

container.appendChild(textarea);
container.appendChild(contador);