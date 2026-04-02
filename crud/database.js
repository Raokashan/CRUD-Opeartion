// database.js
import { Sequelize } from "sequelize";

// PostgreSQL Docker me run ho rahi hai
export const sequelize = new Sequelize("crud_db", "postgres", "1234", {
  host: "localhost",   // agar docker container name use karna ho toh yahan container ka name
  dialect: "postgres",
  logging: false,
});