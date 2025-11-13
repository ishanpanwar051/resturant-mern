import express from "express";
import {
  adminLogin,
  getProfile,
  isAuth,
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin/login", adminLogin);
router.post("/logout", logoutUser);
router.get("/profile", protect, getProfile);
router.get("/is-auth", protect, isAuth);

export default router;
