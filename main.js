// MENU RESPONSIVE
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
menuToggle.addEventListener("click", () => {
  menu.classList.toggle("activo");
});
document.querySelectorAll(".menu-navegacion a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("activo"));
});

// ANIMACIONES AL HACER SCROLL
const elementosAnimados = document.querySelectorAll(".fade-abajo, .fade-in, .slide-izq, .slide-der");
function mostrarScroll() {
  let scrollTop = document.documentElement.scrollTop;
  elementosAnimados.forEach((el) => {
    let alturaElemento = el.offsetTop;
    if (alturaElemento - 500 < scrollTop) {
      el.classList.add("activo");
      let barra = el.querySelector(".barra-progreso div");
      if (barra) {
        let valor = barra.getAttribute("data-progreso");
        barra.style.width = valor + "%";
      }
    }
  });
}
window.addEventListener("scroll", mostrarScroll);

// ANIMACIONES INICIO
window.addEventListener("load", () => {
  const animInicio = document.querySelectorAll("#inicio .fade-abajo, #inicio .fade-in, #inicio .slide-izq, #inicio .slide-der");
  animInicio.forEach(el => el.classList.add("activo"));
});

// PARTICULAS
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
class Particle {
  constructor(){
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = Math.random() > 0.5 ? "#00ffff" : "#ff00ff";
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
    if(this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
  }
  draw(){
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
  }
}
function init(){
  particlesArray = [];
  for(let i=0;i<100;i++){
    particlesArray.push(new Particle());
  }
}
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>{p.update(); p.draw();});
  requestAnimationFrame(animate);
}
init();
animate();
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});
