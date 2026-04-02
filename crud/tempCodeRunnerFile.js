const fastify = require("fastify")({ logger: true });

let users = [];

// CREATE → Add new user
fastify.post("/users", async (req, reply) => {
  try {
    const user = req.body;
    user.id = users.length + 1;
    users.push(user);

    return { message: "User added", user };
  } catch (err) {
    reply.code(400);
    return { message: "Invalid JSON" };
  }
});

// READ → Get all users
fastify.get("/users", async () => {
  return users;
});

// UPDATE → All users
fastify.put("/users", async (req, reply) => {
  try {
    const data = req.body;

    users = users.map(user => ({ ...user, ...data }));

    return {
      message: "All users updated",
      users
    };
  } catch (err) {
    reply.code(400);
    return { message: "Invalid JSON" };
  }
});

// UPDATE → Single user by ID
fastify.put("/users/:id", async (req, reply) => {
  const id = parseInt(req.params.id);
  const updated = req.body;

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    reply.code(404);
    return { message: "User not found" };
  }

  users[index] = { ...users[index], ...updated };

  return {
    message: "User updated",
    user: users[index]
  };
});

// DELETE → Delete ALL users
fastify.delete("/users", async () => {
  users = [];
  return { message: "All users deleted" };
});

// DELETE → Delete user by ID
fastify.delete("/users/:id", async (req, reply) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    reply.code(404);
    return { message: "User not found" };
  }

  const deletedUser = users.splice(index, 1);

  return {
    message: "User deleted",
    user: deletedUser[0]
  };
});

// Start server
fastify.listen({ port: 3000 }, err => {
  if (err) throw err;
  console.log("🚀 Fastify server running on http://localhost:3000");
});
