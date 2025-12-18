const clock = document.getElementById('clock');

function updateClock() {
  clock.innerHTML = new Date().toLocaleTimeString();
}

updateClock();               // run immediately
setInterval(updateClock, 1000);//for 1000 is for 1 sec repeataton;
