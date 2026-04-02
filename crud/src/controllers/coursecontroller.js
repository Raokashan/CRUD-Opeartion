const courseService = require("../services/courseservice");

// CREATE COURSE
exports.createCourse = async (req, reply) => {
  try {
    // Postman se body me title, description aur optional studentIds
    const course = await courseService.addCourse(req.body);
    return { message: "Course added", course };
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

// GET ALL COURSES
exports.getCourses = async (req, reply) => {
  try {
    const courses = await courseService.getCourses();
    return courses; // studentsCount already included
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

// GET COURSE BY ID
exports.getCourseById = async (req, reply) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    return course;
  } catch (err) {
    reply.code(404);
    return { message: err.message };
  }
};

// UPDATE COURSE
exports.updateCourse = async (req, reply) => {
  try {
    const course = await courseService.updateCourse(
      req.params.id,
      req.body
    );
    return { message: "Course updated", course };
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

// SOFT DELETE COURSE
exports.deleteCourse = async (req, reply) => {
  try {
    const course = await courseService.deleteCourse(req.params.id);
    return { message: "Course soft deleted", course };
  } catch (err) {
    reply.code(404);
    return { message: "Course not found" };
  }
};

// GET DELETED COURSES
exports.getDeletedCourses = async (req, reply) => {
  try {
    const courses = await courseService.getDeletedCourses();
    return courses;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

// NEW: GET STUDENTS BY COURSE CODE
exports.getStudentsByCourseCode = async (req, reply) => {
  try {
    const courseCode = req.params.code;
    const students = await courseService.getStudentsByCourseCode(courseCode);
    return students;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};
