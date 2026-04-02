const Fastify = require("fastify");
const fastify = Fastify();
const path = require("path");
const { Server } = require("socket.io");
const ioClient = require("socket.io-client");
const fastifyStatic = require("@fastify/static");

const PORT = 3000;

// Serve static files
fastify.register(fastifyStatic, {
  root: path.join(__dirname),  // index1.html is here
  prefix: "/",                  // serve on /
});

// Optional: Default route (just to be safe)
fastify.get("/", async (request, reply) => {
  return reply.sendFile("index1.html"); // your frontend file
});

fastify.listen({ port: PORT }, (err, address) => {
  if (err) throw err;
  console.log(`Server 1 running at ${address}`);
});

// Socket.io Server
const io = new Server(3001, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Server1: A client connected");
  socket.on("message-from-server2", (data) => {
    console.log("Server1 received:", data);
  });
});

// Connect to Server2 socket
const server2Socket = ioClient("http://localhost:4001");

server2Socket.on("connect", () => {
  console.log("Server1 connected to Server2");
});
