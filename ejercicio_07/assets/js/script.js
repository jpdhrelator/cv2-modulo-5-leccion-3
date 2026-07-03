const container= document.querySelector("#container")
const label = document.createElement('label');
label.textContent = 'Escribe tu nombre y presiona Tab:';
label.style.cssText = 'display:block; color:#000; margin-bottom:8px; font-size:13px;';

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Tu nombre aquí...';
input.style.cssText = 'padding:8px 12px; border-radius:4px; border:1px solid #2d3149; background:#0d1117; color:#e2e8f0; font-size:13px; width:200px;';

const resultado = document.createElement('p');
resultado.style.color = '#34d399';
resultado.style.marginTop = '8px';

container.appendChild(label);
container.appendChild(input);
container.appendChild(resultado);


input.addEventListener('blur',()=>{
    const valor = input.value;
    if (valor) {
      const capitalizado = valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();
      input.value = capitalizado;
      resultado.textContent = `✓ Hola, ${capitalizado}!`;
      console.log('Valor formateado:', capitalizado);
    }
});
input.addEventListener('focus',()=>{
    const valor = input.value;
    if (valor) {
      const upperCase = valor.toUpperCase();
      input.value = upperCase;
      resultado.textContent = `✓ Hola, ${upperCase}!`;
      console.log('Valor formateado:', upperCase);
    }
});