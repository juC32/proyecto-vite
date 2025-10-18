const app = document.getElementById('app');//seleccionando elementos de html con id app
const cabecera = document.createElement('h1');
cabecera.textContent = 'hola desde proyecto en vite';
cabecera.style.color = 'blue';
//añadir el h1 al div con id app
app.appendChild(cabecera);
//agregar un parrafo al div
const parrafo = document.createElement('p');
parrafo.textContent = 'Ejemplo de párrafo';
parrafo.style.color = 'green';
//añadir el h1 al div con id app
app.appendChild(parrafo);

//agregar varias etiquetas al mismo tiempo
let nombres = ['Rosario','Guadalupe','Antonio']
const randomName = nombres[Math.floor(Math.random() * nombres.length)];
const contenido = `
  <div class="mensaje">
    <h2>Bienvenido a mi proyecto ${randomName}</h2>
    <p>Este proyecto esta utilizando vite con JavaScript...</p>
  </div>
`

const contenedor = document.createElement('div')
contenedor.innerHTML = contenido
app.appendChild(contenedor)

//tarea implementar que cada vez que cargue solo muestre
//un nombre de forma aleatoria.

//EVENTOS
const htmlContenedorCounter = `
<div>
  <h2>Contador</h2>
  <p id="valor-contador">0</p>
  <button id="incrementar-btn">Incrementar</button>
  <button id="decrementar-btn">Decrementar</button>
</div>`
const counterDiv = document.createElement('div')
counterDiv.innerHTML = htmlContenedorCounter
app.appendChild(counterDiv)

//logica del contador
let contador = 0
const valorContador = counterDiv.querySelector('#valor-contador')
const incrementarBtn = counterDiv.querySelector('#incrementar-btn')
const decrementarBtn = counterDiv.querySelector('#decrementar-btn')

incrementarBtn.addEventListener('click', () => {
  contador++
  valorContador.textContent = contador
})

decrementarBtn.addEventListener('click', () => {
  contador--
  valorContador.textContent = contador
})
