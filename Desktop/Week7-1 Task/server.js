// server.js
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

// Socket connection logic
io.on('connection', (socket) => {
  console.log('A user connected');
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Emit one random number every second to ALL clients (single interval)
const interval = setInterval(() => {
  const randomNum = Math.floor(Math.random() * 100);
  io.emit('number', randomNum);
}, 1000);

// Start server (don’t auto-start if this file is required by tests)
if (require.main === module) {
  http.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

// Export for tests
module.exports = { app, http, io, interval };
