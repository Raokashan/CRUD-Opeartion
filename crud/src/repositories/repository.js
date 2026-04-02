// const prisma = require("../../prisma/prismaClient");

// exports.createUser = (data) => {
//   return prisma.users.create({ data });
// };

// exports.findUsers = (filters, skip, take) => {
//   return prisma.users.findMany({
//     where: filters,
//     skip,
//     take,
//   });
// };

// exports.countUsers = (filters) => {
//   return prisma.users.count({ where: filters });
// };

// exports.findById = (id) => {
//   return prisma.users.findUnique({
//     where: { id: Number(id) },
//   });
// };

// exports.updateUser = (id, data) => {
//   return prisma.users.update({
//     where: { id },
//     data,
//   });
// };

// exports.softDeleteUser = (id) => {
//   return prisma.users.update({
//     where: { id },
//     data: { deleted_at: new Date() },
//   });
// };

// exports.softDeleteAll = () => {
//   return prisma.users.updateMany({
//     data: { deleted_at: new Date() },
//   });
// };

// exports.getDeletedUsers = () => {
//   return prisma.users.findMany({
//     where: { deleted_at: { not: null } },
//   });
// };




const prisma = require("../../prisma/prismaClient");

// =========================
// STUDENT FUNCTIONS
// =========================

// Create student with manual courseCode
exports.createStudent = (data) => {
  const { id, name, email, courseCode } = data;

  return prisma.student.create({
    data: {
      name,
      email,
      courseCode, // manual from request
    },
  });
};

// Get students with optional filters, skip, take
exports.findStudents = (filters = {}, skip = 0, take = 100) => {
  return prisma.student.findMany({
    where: { ...filters },
    skip,
    take,
  });
};

// Count students
exports.countStudents = (filters = {}) => {
  return prisma.student.count({
    where: { ...filters },
  });
};

// Find student by ID
exports.findStudentById = (id) => {
  return prisma.student.findUnique({
    where: { id },
  });
};

// Update student (name, email, courseCode)
exports.updateStudent = (id, data) => {
  const { name, email, courseCode } = data;

  return prisma.student.update({
    where: { id },
    data: { name, email, courseCode },
  });
};

// Soft delete student
exports.softDeleteStudent = (id) => {
  return prisma.student.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
};

// Get deleted students
exports.getDeletedStudents = () => {
  return prisma.student.findMany({
    where: { deletedAt: { not: null } },
  });
};

// Find students by course code
exports.findStudentsByCourseCode = (courseCode) => {
  return prisma.student.findMany({
    where: { courseCode }, // direct string match
  });
};

// =========================
// COURSE FUNCTIONS
// =========================

// Create course
exports.createCourse = (data) => {
  return prisma.course.create({
    data,
  });
};

// Find all courses
exports.findCourses = () => {
  return prisma.course.findMany({
    where: { deletedAt: null },
  });
};

// Find course by ID
exports.findCourseById = (id) => {
  return prisma.course.findUnique({
    where: { id },
  });
};

// Update course
exports.updateCourse = (id, data) => {
  return prisma.course.update({
    where: { id },
    data,
  });
};

// Soft delete course
exports.softDeleteCourse = (id) => {
  return prisma.course.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
};

// Get deleted courses
exports.getDeletedCourses = () => {
  return prisma.course.findMany({
    where: { deletedAt: { not: null } },
  });
};
