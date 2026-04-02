const Fastify = require("fastify");
const fastify = Fastify();
const path = require("path");
const { Server } = require("socket.io");
const ioClient = require("socket.io-client");
const fastifyStatic = require("@fastify/static");

const PORT = 4000;

// Serve static files
fastify.register(fastifyStatic, {
  root: path.join(__dirname),  // index2.html is here
  prefix: "/",
});

// Optional: Default route
fastify.get("/", async (request, reply) => {
  return reply.sendFile("index2.html");
});

fastify.listen({ port: PORT }, (err, address) => {
  if (err) throw err;
  console.log(`Server 2 running at ${address}`);
});

// Socket.io Server
const io = new Server(4001, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Server2: A client connected");
  socket.on("message-from-server1", (data) => {
    console.log("Server2 received:", data);
  });
});

// Connect to Server1 socket
const server1Socket = ioClient("http://localhost:3001");

server1Socket.on("connect", () => {
  console.log("Server2 connected to Server1");
});
