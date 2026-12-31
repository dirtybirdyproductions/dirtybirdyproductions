(function () {
  const canvas = document.querySelector("#bird-background");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let pointerX = 0;
  let pointerY = 0;

  const birds = Array.from({ length: 8 }, (_, index) => ({
    x: Math.random() * 1.2 - .1,
    y: Math.random() * .55 + .12,
    depth: .35 + Math.random() * .65,
    speed: .000035 + Math.random() * .00004,
    phase: index * 1.31 + Math.random(),
  }));

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function drawBird(bird, time) {
    const progress = (bird.x + time * bird.speed) % 1.25 - .125;
    const baseX = progress * width + pointerX * bird.depth * 18;
    const wave = Math.sin(time * .0008 + bird.phase) * 18 * bird.depth;
    const baseY = bird.y * height + wave + pointerY * bird.depth * 12;
    const size = 8 + bird.depth * 15;
    const flap = Math.sin(time * (.004 + bird.depth * .002) + bird.phase);
    const wingLift = 3 + Math.abs(flap) * size * .7;

    context.save();
    context.translate(baseX, baseY);
    context.rotate(Math.sin(time * .00035 + bird.phase) * .09);

    context.beginPath();
    context.moveTo(0, 0);
    context.quadraticCurveTo(-size * .55, -wingLift, -size * 1.45, -size * .12);
    context.quadraticCurveTo(-size * .72, size * .08, 0, size * .12);
    context.moveTo(0, 0);
    context.quadraticCurveTo(size * .55, -wingLift, size * 1.45, -size * .12);
    context.quadraticCurveTo(size * .72, size * .08, 0, size * .12);
    context.fillStyle = `rgba(216, 255, 56, ${.18 + bird.depth * .24})`;
    context.fill();

    context.beginPath();
    context.ellipse(0, size * .05, size * .18, size * .32, 0, 0, Math.PI * 2);
    context.fillStyle = `rgba(243, 239, 228, ${.35 + bird.depth * .28})`;
    context.fill();
    context.restore();
  }

  function render(time) {
    context.clearRect(0, 0, width, height);
    [...birds].sort((a, b) => a.depth - b.depth).forEach((bird) => drawBird(bird, time));
    if (!reducedMotion) requestAnimationFrame(render);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointerX = (event.clientX / Math.max(width, 1) - .5);
    pointerY = (event.clientY / Math.max(height, 1) - .5);
  });

  resize();
  render(performance.now());
})();
