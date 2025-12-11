const { app, BrowserWindow } = require('electron');
const robot = require('robotjs'); // <--- Import the muscle

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // It must load the file we just made
  win.loadFile('index.html');
}

// THE JIGGLE LOOP
// This runs in the background
setInterval(() => {
  // 1. Get current position
  const mouse = robot.getMousePos();

  // 2. Move it 10 pixels to the right
  robot.moveMouse(mouse.x + 20, mouse.y);

  // 3. Move it back immediately (so it looks like a jitter)
  setTimeout(() => {
    robot.moveMouse(mouse.x, mouse.y);
  }, 100);

  console.log('Jiggled!'); // This prints to your VS Code terminal
}, 5000); // Runs every 5000 milliseconds (5 seconds)

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
