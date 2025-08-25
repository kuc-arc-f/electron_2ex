//import { defineConfig } from "drizzle-kit";
//import 'dotenv/config'
const { defineConfig } = require("drizzle-kit");
require('dotenv').config();
console.log("DATA_DIR=", process.env.DATA_DIR)

export default defineConfig({
  dialect: "postgresql",
  schema: "./src-back/schema.js",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATA_DIR,
  },
  driver: "pglite",
});

