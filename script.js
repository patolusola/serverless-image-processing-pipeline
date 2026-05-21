function resizeImage() {
  const file = document.getElementById('upload').files[0];
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  const img = new Image();
  img.onload = function () {
    const width = 300;
    const height = (img.height / img.width) * width;

    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(img, 0, 0, width, height);
  };

  img.src = URL.createObjectURL(file);
}
