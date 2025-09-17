document.addEventListener('DOMContentLoaded', () => {
  const colorInput = document.getElementById('colorInput');
  const widthInput = document.getElementById('widthInput');
  const sizeInput = document.getElementById('sizeInput');

  const colorValue = document.getElementById('colorValue');
  const widthValue = document.getElementById('widthValue');
  const sizeValue = document.getElementById('sizeValue');

  const text = document.getElementById('modifiableText');
  const container = document.getElementById('textContainer');

  // Initialize styles
  updateStyles();

  // Color
  colorInput.addEventListener('input', () => {
    text.style.color = colorInput.value;
    colorValue.textContent = colorInput.value;
  });

  // Width
  widthInput.addEventListener('input', () => {
    const width = `${widthInput.value}px`;
    container.style.width = width;
    widthValue.textContent = width;
  });

  // Font Size
  sizeInput.addEventListener('input', () => {
    const size = `${sizeInput.value}px`;
    container.style.fontSize = size;
    sizeValue.textContent = size;
  });

  function updateStyles() {
    // Set default values from inputs
    const initialWidth = `${widthInput.value}px`;
    const initialSize = `${sizeInput.value}px`;
    const initialColor = colorInput.value;

    container.style.width = initialWidth;
    container.style.fontSize = initialSize;
    text.style.color = initialColor;

    widthValue.textContent = initialWidth;
    sizeValue.textContent = initialSize;
    colorValue.textContent = initialColor;
  }
});
