const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");
const loader = document.getElementById("loader");

// Circuit pattern generation
let canvasWidth, canvasHeight;
let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.radius = Math.random() * 2 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvasWidth) this.vx *= -1;
    if (this.y < 0 || this.y > canvasHeight) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.6)';
    ctx.fill();
  }
}

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  canvas.width = canvasWidth * dpr;
  canvas.height = canvasHeight * dpr;
  ctx.scale(dpr, dpr);

  // Initialize particles
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function animate() {
  // Semi-transparent background for trail effect
  ctx.fillStyle = 'rgba(5, 8, 22, 0.1)';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Update and draw particles
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Draw connections between nearby particles
  ctx.strokeStyle = 'rgba(0, 255, 136, 0.15)';
  ctx.lineWidth = 1;
  
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}

// Hide loader and start animation
loader.style.display = "none";
animate();

// Contact form handler
function handleSubmit(e) {
  e.preventDefault();
  alert('Thank you for your message! This is a demo form. To make it functional, integrate with a backend service like FormSpree, Netlify Forms, or EmailJS.');
  e.target.reset();
  return false;
}