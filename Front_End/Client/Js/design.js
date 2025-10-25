// Fabric.js 
const canvas = new fabric.Canvas('design-canvas', {

  width: 600,

  height: 400,

  backgroundColor: '#fff'

});


function resizeCanvas() {

  const container = document.getElementById('canvas-container');

  canvas.setWidth(container.clientWidth);

  canvas.setHeight(container.clientHeight);

  canvas.renderAll();

}

window.addEventListener('resize', resizeCanvas);

resizeCanvas();



document.getElementById('draw-mode').onclick = () => {

  canvas.isDrawingMode = true;

  canvas.freeDrawingBrush.width = 3;

  canvas.freeDrawingBrush.color = '#b84c4c';

};



document.getElementById('select-mode').onclick = () => {

  canvas.isDrawingMode = false;

};



document.getElementById('add-text').onclick = () => {

  const text = new fabric.IText('Cake Text', {

    left: 50,

    top: 50,

    fill: '#b84c4c',

    fontSize: 22

  });

  canvas.add(text);

  canvas.setActiveObject(text);
    
};



document.getElementById('clear-all').onclick = () => {

  canvas.clear();

};


document.getElementById('save-img').onclick = () => {

  const dataURL = canvas.toDataURL({

    format: 'png',

    quality: 0.8

  });

  const link = document.createElement('a');

  link.download = 'cake-design.png';

  link.href = dataURL;

  link.click();

  // Optionally, send the image data to the server
  //    fetch('/save-design', {
  //     method: 'POST',
  //    headers: {
  //    'Content-Type': 'application/json'
  //  

};