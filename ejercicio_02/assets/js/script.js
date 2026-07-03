
const divContainer= document.querySelector("#container");
const imgTest= document.querySelector("#img-test");
//console.log(imgTest);

imgTest.setAttribute('alt',"Imagen de Prueba");
imgTest.setAttribute('src','https://placehold.in/80x80@5x.png/dark');
imgTest.setAttribute('width', '80');


const imgNew= document.createElement("img");
imgNew.setAttribute('alt',"Imagen de Prueba Nuevo");
imgNew.setAttribute('src','https://placehold.in/50x50@5x.png');
imgNew.setAttribute('width', '50');
imgNew.setAttribute('id', 'img-test-new');

setTimeout(()=>{
    divContainer.appendChild(imgNew);

    console.log('¿ imgNew tiene alt?', imgNew.hasAttribute('alt'))
    
},3000);