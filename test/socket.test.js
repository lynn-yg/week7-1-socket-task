// Mocha test placeholder 
// test/socket.test.js
const { expect } = require('chai');
const request = require('supertest');
const ioClient = require('socket.io-client');

const { app, http, io, interval } = require('../server');

const PORT = 0; // pick a free port
let server;
let baseURL;

describe('Express + Socket.IO', function () {
  this.timeout(10000);

  before((done) => {
    server = http.listen(PORT, () => {
      const addr = server.address();
      baseURL = `http://localhost:${addr.port}`;
      done();
    });
  });

  after((done) => {
    clearInterval(interval);
    io.removeAllListeners();
    server.close(() => done());
  });

  it('serves the index page', async () => {
    const res = await request(app).get('/');
    expect(res.status).to.equal(200);
    expect(res.text).to.include('Live number');
  });

  it('establishes a socket connection', (done) => {
    const socket = ioClient(baseURL, { transports: ['websocket'], forceNew: true });
    socket.on('connect', () => {
      expect(socket.connected).to.equal(true);
      socket.disconnect();
      done();
    });
    socket.on('connect_error', (err) => done(err));
  });

  it('emits numeric "number" events', (done) => {
    const socket = ioClient(baseURL, { transports: ['websocket'], forceNew: true });
    let received = 0;
    socket.on('number', (n) => {
      try {
        expect(n).to.be.a('number');
        expect(Number.isInteger(n)).to.equal(true);
        expect(n).to.be.at.least(0).and.at.most(99);
        received += 1;
        if (received >= 2) {
          socket.disconnect();
          done();
        }
      } catch (e) {
        socket.disconnect();
        done(e);
      }
    });
    socket.on('connect_error', (err) => done(err));
  });
});

