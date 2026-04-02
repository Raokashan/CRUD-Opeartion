// // db.js
// const { Pool } = require ("pg");

// const pool = new Pool({
//   user: "postgres",           
//   host: "localhost",
//   database: "fastifydb",       
//   password: "raokashan1020",
//   port: 5432
// });

// module.exports = pool;

// const { Pool } = require("pg");

// const pool = new Pool({
//   host: "localhost",   // Docker ne port map kiya hai
//   user: "postgres",
//   password: "1234",
//   database: "fastifydb",
//   port: 5432
// });

// // module.exports = pool;

// const { Pool } = require("pg");

// const pool = new Pool({
//   host: "localhost",
//   user: "user",
//   password: "1234",
//   database: "app_db",
//   port: 5432,
// });

// module.exports = pool;



// db.js
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});



