// const userService = require("../services/service");

// exports.createUser = async (req, reply) => {
//   try {
//     const user = await userService.addUser(req.body);
//     return { message: "User added", user };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// };

// exports.getUsers = async (req, reply) => {
//   try {
//     return await userService.getUsers(req.query);
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// };

// exports.getUserById = async (req, reply) => {
//   try {
//     return await userService.getUserById(req.params.id);
//   } catch (err) {
//     reply.code(404);
//     return { message: err.message };
//   }
// };

// exports.updateUser = async (req, reply) => {
//   try {
//     const user = await userService.updateUser(req.params.id, req.body);
//     return { message: "User updated", user };
//   } catch (err) {
//     reply.code(400);
//     return { message: err.message };
//   }
// };

// exports.deleteUser = async (req, reply) => {
//   try {
//     const user = await userService.deleteUser(req.params.id);
//     return { message: "User deleted", user };
//   } catch (err) {
//     reply.code(404);
//     return { message: "User not found" };
//   }
// };

// exports.deleteAllUsers = async () => {
//   await userService.deleteAllUsers();
//   return { message: "All users deleted" };
// };

// exports.getDeletedUsers = async () => {
//   return userService.getDeletedUsers();
// };

const studentService = require("../services/studentservice");

exports.createStudent = async (req, reply) => {
  try {
    // Postman se body me courseIds bhej sakte ho
    const student = await studentService.addStudent(req.body);
    return { message: "Student added", student };
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

// Get students by course code
exports.getStudentsByCourseCode = async (req, reply) => {
  try {
    const code = req.params.code; // URL se code lo
    const students = await studentService.getStudentsByCourseCode(code);
    return students;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

exports.getStudents = async (req, reply) => {
  try {
    const students = await studentService.getStudents(req.query);
    return students;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

exports.getStudentById = async (req, reply) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    return student;
  } catch (err) {
    reply.code(404);
    return { message: err.message };
  }
};

exports.updateStudent = async (req, reply) => {
  try {
    const student = await studentService.updateStudent(
      req.params.id,
      req.body
    );
    return { message: "Student updated", student };
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};

exports.deleteStudent = async (req, reply) => {
  try {
    const student = await studentService.deleteStudent(req.params.id);
    return { message: "Student soft deleted", student };
  } catch (err) {
    reply.code(404);
    return { message: "Student not found" };
  }
};

exports.getDeletedStudents = async (req, reply) => {
  try {
    const students = await studentService.getDeletedStudents();
    return students;
  } catch (err) {
    reply.code(400);
    return { message: err.message };
  }
};
