# Week7-1 Socket.IO Demo

This project demonstrates real-time communication using **Express** and **Socket.IO** for SIT725 Week 7.

It serves a simple client page that displays a live random number every second from the server.

---

## 🚀 Run the Project

1. Install dependencies:
   ```bash
   npm install
   //start the server
npm start
//open your browser at
http://localhost:3000
✅ Tests

This project uses Mocha, Chai, Supertest, and socket.io-client for testing.

Run tests with:

npm test

Test coverage

✅ Serves the index page (/)

✅ Establishes a socket connection

✅ Emits numeric "number" events (0–99 integers)

📂 Project Structure
Week7-1 Task/
  ├── public/
  │    └── index.html        # Client page
  ├── test/
  │    └── socket.test.js    # Mocha tests
  ├── server.js              # Express + Socket.IO server
  ├── package.json
  ├── package-lock.json
  ├── README.md
  └── .gitignore
