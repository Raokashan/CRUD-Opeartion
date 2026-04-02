const courseRepo = require("../repositories/repository");

// Add new course
exports.addCourse = async (body) => {
  const { title, description, code, studentIds } = body;

  if (!title) {
    throw new Error("Title is required");
  }

  if (!code) {
    throw new Error("Course code is required");
  }

  const data = { title, description, code };

  // Agar studentIds aaye to unko connect karega
  if (studentIds && studentIds.length > 0) {
    data.students = {
      connect: studentIds.map((id) => ({ id })),
    };
  }

  return courseRepo.createCourse(data);
};

// Get all courses
exports.getCourses = async () => {
  const courses = await courseRepo.findCourses();

  return courses.map((c) => ({
    id: c.id,
    title: c.title,
    description: c.description,
    code: c.code,
    studentsCount: c.students.length,
  }));
};

// Get course by ID
exports.getCourseById = async (id) => {
  const course = await courseRepo.findCourseById(id);

  if (!course) {
    throw new Error("Course not found");
  }

  return {
    id: course.id,
    title: course.title,
    description: course.description,
    code: course.code,
    studentsCount: course.students.length,
  };
};

// Update course
exports.updateCourse = async (id, body) => {
  if (!body.title && !body.description && !body.code && !body.studentIds) {
    throw new Error("At least one field is required");
  }

  const data = {};
  if (body.title) data.title = body.title;
  if (body.description) data.description = body.description;
  if (body.code) data.code = body.code;

  if (body.studentIds) {
    data.students = {
      set: body.studentIds.map((id) => ({ id })),
    };
  }

  return courseRepo.updateCourse(id, data);
};

// Soft delete course
exports.deleteCourse = (id) => {
  return courseRepo.softDeleteCourse(id);
};

// Get deleted courses
exports.getDeletedCourses = () => {
  return courseRepo.getDeletedCourses();
};

// Get students by course code
exports.getStudentsByCourseCode = async (courseCode) => {
  if (!courseCode) throw new Error("Course code is required");

  const students = await courseRepo.findStudentsByCourseCode(courseCode);
  return students;
};
