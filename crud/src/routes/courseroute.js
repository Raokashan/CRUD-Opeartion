const courseController = require("../controllers/coursecontroller");

async function courseRoutes(fastify) {
  fastify.post("/courses", courseController.createCourse);
  fastify.get("/courses", courseController.getCourses);
  fastify.get("/courses/:id", courseController.getCourseById);
  fastify.put("/courses/:id", courseController.updateCourse);
  fastify.delete("/courses/:id", courseController.deleteCourse);
  fastify.get("/courses/:code/students", courseController.getStudentsByCourseCode);


  // optional
  fastify.get("/courses/deleted", courseController.getDeletedCourses);
}

module.exports = courseRoutes;
