import { Router } from "express";
import {
  getEnquiries,
  getEnquiryById,
  submitEnquiry,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../controllers/enquiriesController";
import { authenticate } from "../middleware/authMiddleware";
import { createRateLimiter } from "../utils/security";

const router = Router();
const enquiryLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 25,
  message: "Too many submissions received. Please try again shortly.",
});

router.post("/", enquiryLimiter, submitEnquiry); // Public submission endpoint
router.get("/", authenticate, getEnquiries);
router.get("/:id", authenticate, getEnquiryById);
router.patch("/:id/status", authenticate, updateEnquiryStatus);
router.delete("/:id", authenticate, deleteEnquiry);

export default router;
