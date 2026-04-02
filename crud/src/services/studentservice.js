// const userRepo = require("../repositories/repository");

// exports.addUser = async (body) => {
//   const { name, email, password } = body;

//   if (!name || !email || !password) {
//     throw new Error("Name, email, and password are required");
//   }

//   return userRepo.createUser({ name, email, password });
// };

// exports.getUsers = async (query) => {
//   const { name, includeDeleted, page = 1, limit = 2 } = query;

//   const pageNumber = Number(page);
//   const pageSize = Number(limit);

//   const filters = {
//     name: name ? { contains: name } : undefined,
//     deleted_at: includeDeleted === "true" ? undefined : null,
//   };

//   const users = await userRepo.findUsers(
//     filters,
//     (pageNumber - 1) * pageSize,
//     pageSize
//   );

//   const totalUsers = await userRepo.countUsers(filters);

//   return {
//     total: totalUsers,
//     page: pageNumber,
//     limit: pageSize,
//     totalPages: Math.ceil(totalUsers / pageSize),
//     data: users,
//   };
// };

// exports.getUserById = async (id) => {
//   const user = await userRepo.findById(id);

//   if (!user) {
//     throw new Error("User not found");
//   }

//   return user;
// };

// exports.updateUser = async (id, body) => {
//   if (!body.name && !body.email && !body.password) {
//     throw new Error("At least one field is required");
//   }

//   return userRepo.updateUser(id, body);
// };

// exports.deleteUser = (id) => {
//   return userRepo.softDeleteUser(id);
// };

// exports.deleteAllUsers = () => {
//   return userRepo.softDeleteAll();
// };

// exports.getDeletedUsers = () => {
//   return userRepo.getDeletedUsers();
// };



const studentRepo = require("../repositories/repository");

// =========================
// STUDENT FUNCTIONS
// =========================

// Add new student with manual courseCode
exports.addStudent = async (data) => {
  const { name, email, courseCode } = data;

  if (!name || !email || !courseCode) {
    throw new Error("Name, email, and courseCode are required");
  }

  // Directly create student with courseCode
  return studentRepo.createStudent({ name, email, courseCode });
};

// Get all students with optional pagination & filters
exports.getStudents = async (query) => {
  const { name, includeDeleted, page = 1, limit = 10 } = query;

  const pageNumber = Number(page);
  const pageSize = Number(limit);

  const filters = {
    name: name ? { contains: name } : undefined,
    deletedAt: includeDeleted === "true" ? undefined : null,
  };

  const students = await studentRepo.findStudents(
    filters,
    (pageNumber - 1) * pageSize,
    pageSize
  );

  const totalStudents = await studentRepo.countStudents(filters);

  return {
    total: totalStudents,
    page: pageNumber,
    limit: pageSize,
    totalPages: Math.ceil(totalStudents / pageSize),
    data: students,
  };
};

// Get student by ID
exports.getStudentById = async (id) => {
  const student = await studentRepo.findStudentById(id);
  if (!student) throw new Error("Student not found");
  return student;
};

// Update student manually
exports.updateStudent = async (id, data) => {
  const { name, email, courseCode } = data;

  if (!name && !email && !courseCode) {
    throw new Error("At least one field is required");
  }

  const updateData = {};
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (courseCode) updateData.courseCode = courseCode;

  return studentRepo.updateStudent(id, updateData);
};

// Soft delete student
exports.deleteStudent = (id) => studentRepo.softDeleteStudent(id);

// Get deleted students
exports.getDeletedStudents = () => studentRepo.getDeletedStudents();

// =========================
// GET STUDENTS BY COURSE CODE
// =========================
exports.getStudentsByCourseCode = async (code) => {
  if (!code) throw new Error("courseCode is required");

  const students = await studentRepo.findStudentsByCourseCode(code);

  return {
    courseCode: code,
    studentsCount: students.length,
    students,
  };
};
