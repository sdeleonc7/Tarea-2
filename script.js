let startTime;
let elapsedTime = 0;
let timerInterval;
let results = [];

//obtener los id del html
const display = document.getElementById("display"); //cronometro
const StartBoton = document.getElementById("startBtn"); //boton de inicio
const CapturarBoton = document.getElementById("captureBtn"); // boton para regisrar corredor
const stopBoton = document.getElementById("stopBtn"); //boton de Parar o deneter el contador
const ResetBoton = document.getElementById("resetBtn"); // boton para reiniciar la carrera
const Resultado = document.getElementById("resultsBody"); // posiciones

// tiempo
function timeToString(time) {
  let diffInHrs = time / 3600000;
  let hh = Math.floor(diffInHrs);
  let diffInMin = (diffInHrs - hh) * 60;
  let mm = Math.floor(diffInMin);
  let diffInSec = (diffInMin - mm) * 60;
  let ss = Math.floor(diffInSec);
  let diffInMs = (diffInSec - ss) * 100;
  let ms = Math.floor(diffInMs);
  return `${mm.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;
} // fin timeToString

function start() {
  clearInterval(timerInterval);
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.innerHTML = timeToString(elapsedTime);
  }, 10);
  StartBoton.disabled = true;
  CapturarBoton.disabled = false;
} // fin start

function capture() {
  const currentTime = elapsedTime;
  const isFirst = results.length === 0;
  const leaderTime = isFirst ? currentTime : results[0].time;
  const diff = currentTime - leaderTime;
  const competitor = {
    pos: results.length + 1,
    time: currentTime,
    formattedTime: timeToString(currentTime) + "  ",
    diff: isFirst ? "- - -" : `  ${timeToString(diff)}`,
  };
  results.push(competitor);
  renderResults();
} // fin capture

function renderResults() {
  Resultado.innerHTML = "";
  results.forEach((c) => {
    const row = `<tr>
            <td>${c.pos} </td>
            <td>Competidor  ${c.pos}---   </td>
            <td>  ${c.formattedTime}      </td>
            <td class="${c.pos === 1 ? "lider" : "gap"}">${c.diff}</td>
        </tr>`;
    Resultado.insertAdjacentHTML("beforeend", row);
  });
} // fin renderResults

function stop() {
  clearInterval(timerInterval); // Detiene el reloj
  StartBoton.disabled = false; // Permite reanudar si fuera necesario
  captureBoton.disabled = true; // Deshabilita capturas mientras está parado
} //fin stop

function reset() {
  clearInterval(timerInterval);
  display.innerHTML = "00:00:00.00";
  elapsedTime = 0;
  results = [];
  Resultado.innerHTML = "";
  StartBoton.disabled = false;
  CapturarBoton.disabled = true;
} // fin reset

// Event Listeners
StartBoton.addEventListener("click", start);
CapturarBoton.addEventListener("click", capture);
ResetBoton.addEventListener("click", reset);
stopBoton.addEventListener("click", stop);
