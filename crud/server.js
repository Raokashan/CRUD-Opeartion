// const http = require("http");

// let users = [];

// http.createServer((req, res) => {
//   res.setHeader("Content-Type", "application/json");

//   // CREATE
//   if (req.method === "POST" && req.url === "/users") {
//     let body = "";
//     req.on("data", chunk => body += chunk);
//     req.on("end", () => {
//       const user = JSON.parse(body);
//       users.push(user);
//       res.end(JSON.stringify(user));
//     });
//   }

//   // READ
//   else if (req.method === "GET" && req.url === "/users") {
//     res.end(JSON.stringify(users));
//   }

//   // UPDATE
//   else if (req.method === "PUT" && req.url === "/users") {
//     let body = "";
//     req.on("data", c => body += c);
//     req.on("end", () => {
//       const updated = JSON.parse(body);
//       users[0] = updated;   // simple: pehla user update
//       res.end(JSON.stringify(updated));
//     });
//   }

//   // DELETE
//   else if (req.method === "DELETE" && req.url === "/users") {
//     users = [0];
//     res.end(JSON.stringify({ message: "All users deleted" }));
//   }

//   else {
//     res.end(JSON.stringify({ message: "Route not found" }));
//   }

// }).listen(3000, () => console.log("Server running on 3000"));

const http = require("http");

// Users array
let users = [];

// Server
http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  // CREATE → Add new user
  if (req.method === "POST" && req.url === "/users") {
    let body = "";

    // Data receive
    req.on("data", chunk => body += chunk);

    // Data complete
    req.on("end", () => {
      try {
        const user = JSON.parse(body);

        // Unique ID for user
        user.id = users.length + 1;

        // Add to users array
        users.push(user);

        res.end(JSON.stringify({ message: "User added", user }));
      } catch (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ message: "Invalid JSON" }));
      }
    });
  }

  // READ → Get all users
  else if (req.method === "GET" && req.url === "/users") {
    res.end(JSON.stringify(users));
  }

 // UPDATE → All users
else if (req.method === "PUT" && req.url === "/users") {
  let body = "";
  req.on("data", chunk => body += chunk);

  req.on("end", () => {
    try {
      const data = JSON.parse(body);

      users = users.map(user => ({ ...user, ...data }));

      res.end(JSON.stringify({
        message: "All users updated",
        users
      }));
    } catch {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: "Invalid JSON" }));
    }
  });
}

// UPDATE → Single user by ID
else if (req.method === "PUT" && req.url.startsWith("/users/")) {
  const id = parseInt(req.url.split("/")[2]);

  let body = "";
  req.on("data", chunk => body += chunk);

  req.on("end", () => {
    try {
      const updated = JSON.parse(body);

      const index = users.findIndex(u => u.id === id);

      if (index === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "User not found" }));
      }

      users[index] = { ...users[index], ...updated };

      res.end(JSON.stringify({
        message: "User updated",
        user: users[index]
      }));
    } catch {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: "Invalid JSON" }));
    }
  });
}


   // DELETE → Delete ALL users
else if (req.method === "DELETE" && req.url === "/users") {
  users = [];
  res.end(JSON.stringify({ message: "All users deleted" }));
}

  // DELETE → Delete user by ID
else if (req.method === "DELETE" && req.url.startsWith("/users/")) {
  const id = parseInt(req.url.split("/")[2]);

 
  // Single user delete
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "User not found" }));
  }

  const deletedUser = users.splice(index, 1);

  res.end(JSON.stringify({
    message: "User deleted",
    user: deletedUser[0]
  }));
}


  // Route not found
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Route not found" }));
  }

}).listen(3000, () => console.log("Server running on 3000"));
