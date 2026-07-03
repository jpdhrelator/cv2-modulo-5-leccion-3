const container= document.querySelector("#container")

const frutas = ['🍎 Manzana', 
                '🍌 Platano', 
                '🍊 Naranja', 
                '🍇 Uva', 
                '🥝 Kiwi'];

const h3 = document.createElement('h3');
h3.textContent=" Lista de Frutas";
h3.style.color="#407bf0";

container.appendChild(h3);



contador=1;
//setInterval(() => {
    console.log('iniciado');
    
    const ul= document.createElement('ul');
    container.appendChild(ul);
    frutas.forEach((f)=>{
        const li= document.createElement('li');
        li.textContent=f;
        //ul.appendChild(li);

        setTimeout(()=>ul.appendChild(li),1500*contador);
        contador++
    });
   // setTimeout(()=>container.removeChild(ul),10000);
    //;
//},11000);
