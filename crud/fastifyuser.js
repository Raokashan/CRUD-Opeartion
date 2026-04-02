// const fastify = require("fastify")({ logger: true });
// const { Pool } = require("pg");

// // ------------------- PostgreSQL Pool ------------------- //
// const pool = new Pool({
//   host: "localhost",    // Docker container exposed port
//   user: "user",
//   password: "1234",
//   database: "app_db",
//   port: 5432,
// });

// // ------------------- Test DB Connection & Create Table ------------------- //
// async function testDB() {
//   try {
//     await pool.query("SELECT 1");
//     console.log("✅ PostgreSQL connected successfully");
//   } catch (err) {
//     console.error("❌ PostgreSQL connection failed:", err.message);
//     process.exit(1);
//   }
// }

// // ------------------- ROUTES ------------------- //

// // ROOT - test
// fastify.get("/", async () => {
//   return { message: "Fastify CRUD app is running!" };
// });

// // CREATE → Add new user
// fastify.post("/users", async (req, reply) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     reply.code(400);
//     return { message: "Name, email, and password are required" };
//   }

//   try {
//     const result = await pool.query(
//       "INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING *",
//       [name, email, password]
//     );

//     return { message: "User added", user: result.rows[0] };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // GET → All users
// fastify.get("/users", async () => {
//   const result = await pool.query("SELECT * FROM users");
//   return result.rows;
// });

// // GET → Single user by UUID
// fastify.get("/users/:id", async (req, reply) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);

//     if (result.rows.length === 0) {
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     return result.rows[0];
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // UPDATE → Single user by UUID
// fastify.put("/users/:id", async (req, reply) => {
//   const { id } = req.params;
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     reply.code(400);
//     return { message: "Name, email, and password are required" };
//   }

//   try {
//     const result = await pool.query(
//       "UPDATE users SET name=$1, email=$2, password=$3 WHERE id=$4 RETURNING *",
//       [name, email, password, id]
//     );

//     if (result.rows.length === 0) {
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     return { message: "User updated", user: result.rows[0] };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // UPDATE → All users
// fastify.put("/users", async (req, reply) => {
//   const { name, email, password } = req.body;

//   if (!name && !email && !password) {
//     reply.code(400);
//     return { message: "At least one field (name, email, or password) is required" };
//   }

//   try {
//     const fields = [];
//     const values = [];
//     let index = 1;

//     if (name) {
//       fields.push(`name=$${index}`);
//       values.push(name);
//       index++;
//     }
//     if (email) {
//       fields.push(`email=$${index}`);
//       values.push(email);
//       index++;
//     }
//     if (password) {
//       fields.push(`password=$${index}`);
//       values.push(password);
//       index++;
//     }

//     const query = `UPDATE users SET ${fields.join(", ")} RETURNING *`;
//     const result = await pool.query(query, values);

//     return { message: "All users updated", users: result.rows };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // DELETE → Single user by UUID
// fastify.delete("/users/:id", async (req, reply) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query(
//       "DELETE FROM users WHERE id=$1 RETURNING *",
//       [id]
//     );

//     if (result.rows.length === 0) {
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     return { message: "User deleted", user: result.rows[0] };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // DELETE → All users
// fastify.delete("/users", async () => {
//   await pool.query("DELETE FROM users");
//   return { message: "All users deleted" };
// });

// // ------------------- START SERVER ------------------- //
// async function startServer() {
//   await testDB(); // Check DB & create table
//   fastify.listen({ port: 3000, host: "0.0.0.0" }, (err, address) => {
//     if (err) throw err;
//     console.log(`🚀 Fastify server running on ${address}`);
//   });
// }

// startServer();











// require("dotenv").config();
// const fastify = require("fastify")({ logger: true });

// // ------------------- Prisma Client ------------------- //
// // UPDATED: Using Prisma instead of pg Pool
// const { PrismaClient } = require("@prisma/client");
// const prisma = new PrismaClient();

// // ------------------- ROUTES ------------------- //

// // ROOT - test
// fastify.get("/", async () => {
//   return { message: "Fastify CRUD app is running!" };
// });

// // CREATE → Add new user
// fastify.post("/users", async (req, reply) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     reply.code(400);
//     return { message: "Name, email, and password are required" };
//   }

//   try {
//     // UPDATED: Using Prisma create
//     const user = await prisma.users.create({
//       data: { name, email, password },
//     });

//     return { message: "User added", user };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // GET → All users
// fastify.get("/users", async () => {
//   // UPDATED: Using Prisma findMany
//   const users = await prisma.users.findMany();
//   return users;
// });

// // GET → Single user by UUID
// fastify.get("/users/:id", async (req, reply) => {
//   const { id } = req.params;

//   try {
//     // UPDATED: Using Prisma findUnique
//     const user = await prisma.users.findUnique({ where: { id } });

//     if (!user) {
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     return user;
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // UPDATE → Single user by UUID
// fastify.put("/users/:id", async (req, reply) => {
//   const { id } = req.params;
//   const { name, email, password } = req.body;

//   if (!name && !email && !password) {
//     reply.code(400);
//     return { message: "At least one field (name, email, or password) is required" };
//   }

//   try {
//     // UPDATED: Using Prisma update
//     const updatedUser = await prisma.users.update({
//       where: { id },
//       data: { name, email, password },
//     });

//     return { message: "User updated", user: updatedUser };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // DELETE → Single user by UUID
// fastify.delete("/users/:id", async (req, reply) => {
//   const { id } = req.params;

//   try {
//     // UPDATED: Using Prisma delete
//     const deletedUser = await prisma.users.delete({ where: { id } });

//     return { message: "User deleted", user: deletedUser };
//   } catch (err) {
//     reply.code(404);
//     return { message: "User not found" };
//   }
// });

// // DELETE → All users
// fastify.delete("/users", async () => {
//   // UPDATED: Using Prisma deleteMany
//   await prisma.users.deleteMany();
//   return { message: "All users deleted" };
// });

// // ------------------- START SERVER ------------------- //
// async function startServer() {
//   // NO MORE testDB() with Pool — Prisma handles connection automatically
//   fastify.listen({ port: 3000, host: "0.0.0.0" }, (err, address) => {
//     if (err) throw err;
//     console.log(`🚀 Fastify server running on ${address}`);
//   });
// }

// startServer();










require("dotenv").config();
const fastify = require("fastify")({ logger: true });
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"], // optional for debugging
});



// Helper for logging
function logStart(fnName, data) {
  console.log(`➡️ [START] ${fnName}`, data || "");
}

function logEnd(fnName, result) {
  console.log(`✅ [END] ${fnName}`, result || "");
}

// ROOT route
fastify.get("/", async () => {
  const fnName = "GET /";
  logStart(fnName);

  const result = { message: "Fastify CRUD app is running!" };

  logEnd(fnName, result);
  return result;
});

// CREATE → Add new user
fastify.post("/users", async (req, reply) => {
  const fnName = "POST /users";
  logStart(fnName, req.body);

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    const errMsg = "Name, email, and password are required";
    logEnd(fnName, { error: errMsg });
    reply.code(400);
    return { message: errMsg };
  }

  try {
    const user = await prisma.users.create({
      data: { name, email, password },
    });

    logEnd(fnName, user);
    return { message: "User added", user };
  } catch (err) {
    logEnd(fnName, { error: err.message });
    reply.code(400);
    return { message: err.message };
  }
});

// GET → All users
// fastify.get("/users", async () => {
//   const fnName = "GET /users";
//   logStart(fnName);

//   try {
//     const users = await prisma.users.findMany({
//   where: { deleted_at: null },
// });
//     logEnd(fnName, { count: users.length });
//     return users;
//   } catch (err) {
//     logEnd(fnName, { error: err.message });
//     return { message: err.message };
//   }
// });

// // GET → Single user by UUID
// fastify.get("/users/:id", async (req, reply) => {
//   const fnName = "GET /users/:id";
//   logStart(fnName, req.params);

//   const { id } = req.params;

//   try {
//     const user = await prisma.users.findUnique({
//   where: { id, deleted_at: null },
// });

//     if (!user) {
//       logEnd(fnName, { error: "User not found" });
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     logEnd(fnName, user);
//     return user;
//   } catch (err) {
//     logEnd(fnName, { error: err.message });
//     reply.code(400);
//     return { message: err.message };
//   }
// });



// // get all
// fastify.get("/users", async (request, reply) => {
//   const fnName = "GET /users";
//   logStart(fnName, request.query);

//   const { name, includeDeleted } = request.query; // query params

//   try {
//     const users = await prisma.users.findMany({
//       where: {
//         name: name ? { contains: name } : undefined,
//         deleted_at: includeDeleted === "true" ? undefined : null, // deleted users ko include karna optional
//       },
//     });

//     logEnd(fnName, { count: users.length });
//     return users;
//   } catch (err) {
//     logEnd(fnName, { error: err.message });
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// // get by id
// fastify.get("/users/:id", async (request, reply) => {
//   const { id } = request.params;

//   try {
//     const user = await prisma.users.findUnique({
//       where: { id: Number(id) },
//     });

//     if (!user) {
//       reply.code(404);
//       return { message: "User not found" };
//     }

//     return user;
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// });

// get all with pagination
fastify.get("/users", async (request, reply) => {
  const fnName = "GET /users";
  logStart(fnName, request.query);

  // ✅ YAHAN pagination params add kiye
  const { name, includeDeleted, page = 1, limit = 2 } = request.query;

  try {
    const pageNumber = Number(page);
    const pageSize = Number(limit);

    const users = await prisma.users.findMany({
      where: {
        name: name ? { contains: name } : undefined,
        deleted_at: includeDeleted === "true" ? undefined : null,
      },
      // ✅ YAHAN pagination logic add ki
      skip: (pageNumber - 1) * pageSize,
      take: pageSize,
    });

    // ✅ Total count nikalne ke liye add kiya
    const totalUsers = await prisma.users.count({
      where: {
        name: name ? { contains: name } : undefined,
        deleted_at: includeDeleted === "true" ? undefined : null,
      },
    });

    logEnd(fnName, { count: users.length });

    return {
      total: totalUsers,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(totalUsers / pageSize),
      data: users,
    };

  } catch (err) {
    logEnd(fnName, { error: err.message });
    reply.code(400);
    return { message: err.message };
  }
});


// get by id (NO pagination here ❌)
fastify.get("/users/:id", async (request, reply) => {
  const { id } = request.params;

  try {
    const user = await prisma.users.findUnique({
      where: { id: Number(id) },
    });

    if (!user) {
      reply.code(404);
      return { message: "User not found" };
    }

    return user;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
});





// UPDATE → Single user by UUID
fastify.put("/users/:id", async (req, reply) => {
  const fnName = "PUT /users/:id";
  logStart(fnName, { params: req.params, body: req.body });

  const { id } = req.params;
  const { name, email, password } = req.body;

  if (!name && !email && !password) {
    const errMsg = "At least one field is required";
    logEnd(fnName, { error: errMsg });
    reply.code(400);
    return { message: errMsg };
  }

  try {
    const updatedUser = await prisma.users.update({
      where: { id },
      data: { name, email, password },
    });

    logEnd(fnName, updatedUser);
    return { message: "User updated", user: updatedUser };
  } catch (err) {
    logEnd(fnName, { error: err.message });
    reply.code(400);
    return { message: err.message };
  }
});

// DELETE → Single user by UUID
fastify.delete("/users/:id", async (req, reply) => {
  const fnName = "DELETE /users/:id";
  logStart(fnName, req.params);

  const { id } = req.params;

  try {
    const deletedUser = await prisma.users.update({
  where: { id },
  data: {
    deleted_at: new Date()
  }
});

    // await prisma.users.delete({ where: { id } });
    logEnd(fnName, deletedUser);
    return { message: "User deleted", user: deletedUser };
  } catch (err) {
    logEnd(fnName, { error: "User not found" });
    reply.code(404);
    return { message: "User not found" };
  }
});

// DELETE → All users
fastify.delete("/users", async () => {
  const fnName = "DELETE /users";
  logStart(fnName);

  try {
    // await prisma.users.deleteMany();
    await prisma.users.updateMany({
  data: { deleted_at: new Date() },
});

    logEnd(fnName, { message: "All users deleted" });
    return { message: "All users deleted" };
  } catch (err) {
    logEnd(fnName, { error: err.message });
    return { message: err.message };
  }
});

// deleted users
fastify.get("/users/deleted", async (req, reply) => {
  const users = await prisma.users.findMany({
    where: {
      deleted_at: { not: null }
    }
  });

  return users;
});


// START SERVER
fastify.listen({ port: 3000, host: "0.0.0.0" }, (err, address) => {
  if (err) throw err;
  console.log(`🚀 Fastify server running on ${address}`);
});
