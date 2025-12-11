/* renderer.js */
const { ipcRenderer } = require('electron');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusSpan = document.getElementById('status');

startBtn.addEventListener('click', () => {
  // Send signal to the Main Process engine
  ipcRenderer.send('start-jiggle');

  // Update UI immediately
  statusSpan.innerText = 'JIGGLING ACTIVE!';
  statusSpan.style.color = '#28a745';
  startBtn.style.opacity = '0.5';
  startBtn.disabled = true;
  stopBtn.style.opacity = '1';
  stopBtn.disabled = false;
});

stopBtn.addEventListener('click', () => {
  // Send signal to the Main Process engine
  ipcRenderer.send('stop-jiggle');

  // Update UI
  statusSpan.innerText = 'Idling...';
  statusSpan.style.color = '#ebc334';
  startBtn.style.opacity = '1';
  startBtn.disabled = false;
  stopBtn.style.opacity = '0.5';
  stopBtn.disabled = true;
});
