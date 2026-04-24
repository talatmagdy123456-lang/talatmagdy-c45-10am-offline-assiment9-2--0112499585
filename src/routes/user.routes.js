import express from "express";
import {
  signup,
  login,
  updateUser,
  deleteUser,
  getUser
} from "../controllers/user.controller.js";

import { auth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// 1️⃣ Signup
router.post("/signup", signup);

// 2️⃣ Login
router.post("/login", login);

// 3️⃣ Update logged-in user
router.patch("/", auth, updateUser);

// 4️⃣ Delete logged-in user
router.delete("/", auth, deleteUser);

// 5️⃣ Get logged-in user
router.get("/", auth, getUser);

export default router;  
