// const http = require("http");

// // Users array
// let users = [];

// // Server
// http.createServer((req, res) => {
//   res.setHeader("Content-Type", "application/json");

//   // CREATE → Add new user
//   if (req.method === "POST" && req.url === "/users") {
//     let body = "";

//     // Data receive
//     req.on("data", chunk => body += chunk);

//     // Data complete
//     req.on("end", () => {
//       try {
//         const user = JSON.parse(body);

//         // Unique ID for user
//         user.id = users.length + 1;

//         // Add to users array
//         users.push(user);

//         res.end(JSON.stringify({ message: "User added", user }));
//       } catch (err) {
//         res.statusCode = 400;
//         res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }
//     });
//   }

//   // READ → Get all users
//   else if (req.method === "GET" && req.url === "/users") {
//     res.end(JSON.stringify(users));
//   }

//  // UPDATE → All users
// else if (req.method === "PUT" && req.url === "/users") {
//   let body = "";
//   req.on("data", chunk => body += chunk);

//   req.on("end", () => {
//     try {
//       const data = JSON.parse(body);

//       users = users.map(user => ({ ...user, ...data }));

//       res.end(JSON.stringify({
//         message: "All users updated",
//         users
//       }));
//     } catch {
//       res.statusCode = 400;
//       res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }
//     });
//   }

// // UPDATE → Single user by ID
// else if (req.method === "PUT" && req.url.startsWith("/users/")) {
//   const id = parseInt(req.url.split("/")[2]);

//   let body = "";
//   req.on("data", chunk => body += chunk);

//   req.on("end", () => {
//     try {
//       const updated = JSON.parse(body);

//       const index = users.findIndex(u => u.id === id);

//       if (index === -1) {
//         res.statusCode = 404;
//         return res.end(JSON.stringify({ message: "User not found" }));
//       }

//       users[index] = { ...users[index], ...updated };

//       res.end(JSON.stringify({
//         message: "User updated",
//         user: users[index]
//       }));
//     } catch {
//       res.statusCode = 400;
//       res.end(JSON.stringify({ message: "Invalid JSON" }));
//     }
//   });
// }


//    // DELETE → Delete ALL users
// else if (req.method === "DELETE" && req.url === "/users") {
//   users = [];
//   res.end(JSON.stringify({ message: "All users deleted" }));
// }

//   // DELETE → Delete user by ID
// else if (req.method === "DELETE" && req.url.startsWith("/users/")) {
//   const id = parseInt(req.url.split("/")[2]);

 
//   // Single user delete
//   const index = users.findIndex(u => u.id === id);

//   if (index === -1) {
//     res.statusCode = 404;
//     return res.end(JSON.stringify({ message: "User not found" }));
//   }

//   const deletedUser = users.splice(index, 1);

//   res.end(JSON.stringify({
//     message: "User deleted",
//     user: deletedUser[0]
//   }));
// }


//   // Route not found
//   else {
//     res.statusCode = 404;
//     res.end(JSON.stringify({ message: "Route not found" }));
//   }

// }).listen(3000, () => console.log("Server running on 3000"));






import Fastify from "fastify";
import { sequelize } from "./database.js";
import { User } from "./models/user.js";

const fastify = Fastify({ logger: true });

// Test DB connection & start server
(async () => {
  try {  
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connected");

    // Sync models (creates table if not exists)
    await sequelize.sync();

    // ---- ROUTES ----

    // GET all users
    fastify.get("/users", async (request, reply) => {
      const users = await User.findAll();
      return users;
    });

    // POST new user
    fastify.post("/users", async (request, reply) => {
      const { name, email, courseCode } = request.body;
      const user = await User.create({ name, email, courseCode });
      return user;
    });

    // PUT / update user by id
    fastify.put("/users/:id", async (request, reply) => {
      const { id } = request.params;
      const { name, email, courseCode } = request.body;

      const user = await User.findByPk(id);
      if (!user) {
        return reply.status(404).send({ message: "User not found" });
      }

      await user.update({ name, email, courseCode });
      return user;
    });

    // DELETE user by id
    fastify.delete("/users/:id", async (request, reply) => {
      const { id } = request.params;
      const user = await User.findByPk(id);
      if (!user) {
        return reply.status(404).send({ message: "User not found" });
      }

      await user.destroy();
      return { message: "User deleted" };
    });

    // ---- END ROUTES ----

    await fastify.listen({ port: 3000 });
    console.log("🚀 Server running at http://localhost:3000");

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();