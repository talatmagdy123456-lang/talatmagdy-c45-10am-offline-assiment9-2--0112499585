import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "./src/config/db.js";
import userRoutes from "./src/routes/user.routes.js";
import noteRoutes from "./src/routes/note.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/notes", noteRoutes);

// DB Connection
dbConnection();

// Start Server
app.listen(process.env.PORT, () => {
  console.log("Server running");
});