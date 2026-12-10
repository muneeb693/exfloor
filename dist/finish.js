const chipColors = ['#151713', '#242723', '#373d39', '#73766b', '#999b8d', '#cccbb8', '#deded3'];

for (const canvas of document.querySelectorAll('[data-finish]')) {
  const context = canvas.getContext('2d');
  if (!context) continue;
  const { width, height } = canvas;
  let seed = 2123;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  if (canvas.dataset.finish === 'flake') {
    context.fillStyle = '#565b54';
    context.fillRect(0, 0, width, height);
    for (let index = 0; index < width * height / 10; index++) {
      const x = random() * width;
      const y = random() * height;
      const size = (1 + 4 * random()) * (.6 + y / height * .8);
      context.fillStyle = chipColors[Math.floor(random() * chipColors.length)];
      context.beginPath();
      for (let vertex = 0; vertex < 5; vertex++) {
        const angle = vertex * Math.PI * 2 / 5;
        const radius = size * (.35 + random());
        const nextX = x + Math.cos(angle) * radius;
        const nextY = y + Math.sin(angle) * radius * .75;
        if (vertex === 0) context.moveTo(nextX, nextY);
        else context.lineTo(nextX, nextY);
      }
      context.fill();
    }
  } else {
    const sample = context.createImageData(width, height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const bend = 2 * Math.sin(x / 151) + Math.sin((x + y) / 106);
        const wave = Math.sin(y / 27 + x / 92 + bend);
        const ribbon = Math.pow(.5 + .5 * wave, 4) * 135;
        const sparkle = random() * 10;
        const offset = (y * width + x) * 4;
        sample.data.set([33 + ribbon + sparkle, 35 + ribbon * .95 + sparkle, 31 + ribbon * .79 + sparkle, 255], offset);
      }
    }
    context.putImageData(sample, 0, 0);
  }
  const sheen = context.createLinearGradient(0, 0, width, height);
  sheen.addColorStop(0, '#0007');
  sheen.addColorStop(.43, '#fff2');
  sheen.addColorStop(.6, '#fff0');
  sheen.addColorStop(1, '#0005');
  context.fillStyle = sheen;
  context.fillRect(0, 0, width, height);
}
