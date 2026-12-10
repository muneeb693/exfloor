const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const scene of document.querySelectorAll('[data-depth]')) {
  scene.addEventListener('pointermove', (event) => {
    if (!motion.matches || event.pointerType === 'touch') return;
    const bounds = scene.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
    const vertical = (event.clientY - bounds.top) / bounds.height - .5;
    scene.style.setProperty('--tilt-x', `${vertical * -6}deg`);
    scene.style.setProperty('--tilt-y', `${horizontal * 8}deg`);
  });
  scene.addEventListener('pointerleave', () => {
    scene.style.removeProperty('--tilt-x');
    scene.style.removeProperty('--tilt-y');
  });
}
