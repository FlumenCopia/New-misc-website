import { Router } from "express";
import { login, getMe, changePassword } from "../controllers/authController";
import { authenticate } from "../middleware/authMiddleware";
import { createRateLimiter } from "../utils/security";

const router = Router();
const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many login attempts. Please wait 15 minutes and try again.",
});

router.post("/login", loginLimiter, login);
router.get("/me", authenticate, getMe);
router.post("/change-password", authenticate, changePassword);

export default router;
