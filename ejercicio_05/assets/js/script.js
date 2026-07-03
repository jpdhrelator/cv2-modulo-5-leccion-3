const sto=(a,t)=>setTimeout(a,t*1500);

const container= document.querySelector("#container")
const box= document.createElement('div');

box.textContent="Soy un div con estilos dinamicos"
container.appendChild(box);

sto(()=>box.style.backgroundColor='#5b8af0',1);
sto(()=>box.style.color='#ffffff',2);
sto(()=>box.style.padding='16px 20px',3);
sto(()=>box.style.borderRadius='8px',4);
sto(()=>box.style.fontSize='14px',5);
sto(()=>box.style.fontWeight='600',5);
sto(()=>box.style.marginTop='8px',5);
sto(()=>box.style.transition='all 0.3s',5);