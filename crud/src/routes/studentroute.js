// const userController = require("../controllers/controller");

// async function userRoutes(fastify) {
//   fastify.get("/", async () => {
//     return { message: "Fastify CRUD app is running!" };
//   });

//   fastify.post("/users", userController.createUser);
//   fastify.get("/users", userController.getUsers);
//   fastify.get("/users/:id", userController.getUserById);
//   fastify.put("/users/:id", userController.updateUser);
//   fastify.delete("/users/:id", userController.deleteUser);
//   fastify.delete("/users", userController.deleteAllUsers);
//   fastify.get("/users/deleted", userController.getDeletedUsers);
// }

// module.exports = userRoutes;


const studentController = require("../controllers/studentController");

async function studentRoutes(fastify) {
  fastify.post("/students", studentController.createStudent);
  fastify.get("/students", studentController.getStudents);
  fastify.get("/students/:id", studentController.getStudentById);
  fastify.put("/students/:id", studentController.updateStudent);
  fastify.delete("/students/:id", studentController.deleteStudent);
  fastify.get("/students/course/:code", studentController.getStudentsByCourseCode);


  // optional
  fastify.get("/students/deleted", studentController.getDeletedStudents);
}



module.exports = studentRoutes;

