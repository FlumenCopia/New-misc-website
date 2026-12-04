import express, { Application, Request, Response } from "express";
import cors from "cors";
import path from "path";
import { errorHandler } from "./middleware/errorHandler";
import { authenticate } from "./middleware/authMiddleware";

// Import route modules
import authRoutes from "./routes/authRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";
import settingsRoutes from "./routes/settingsRoutes";
import bannersRoutes from "./routes/bannersRoutes";
import servicesRoutes from "./routes/servicesRoutes";
import subServicesRoutes from "./routes/subServicesRoutes";
import clientLogosRoutes from "./routes/clientLogosRoutes";
import teamMembersRoutes from "./routes/teamMembersRoutes";
import testimonialsRoutes from "./routes/testimonialsRoutes";
import blogCategoriesRoutes from "./routes/blogCategoriesRoutes";
import blogsRoutes from "./routes/blogsRoutes";
import faqsRoutes from "./routes/faqsRoutes";
import careersRoutes from "./routes/careersRoutes";
import enquiriesRoutes from "./routes/enquiriesRoutes";
import mediaRoutes from "./routes/mediaRoutes";
import pagesRoutes from "./routes/pagesRoutes";
import projectsRoutes from "./routes/projectsRoutes";
import navigationRoutes from "./routes/navigationRoutes";
import { seedWebsiteData } from "./utils/seedWebsite";

const app: Application = express();
app.set("trust proxy", 1);

// Global Middleware
const defaultOrigins = [
  "https://miscarchive.com",
  "https://www.miscarchive.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3070",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];
const envCors = process.env.CORS_ORIGINS || process.env.CORS_ORIGIN;
const allowedOrigins = envCors
  ? envCors.split(",").map((o) => o.trim()).filter(Boolean)
  : defaultOrigins;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Static uploads directory with caching and security headers
const uploadDir = path.resolve(process.cwd(), "uploads");
app.use(
  "/uploads",
  express.static(uploadDir, {
    maxAge: "7d",
    etag: true,
    setHeaders: (res) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  })
);

// Health check endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    service: "MiscArchive Admin API",
    timestamp: new Date().toISOString(),
  });
});

// Seed endpoint for initializing authentic content (admin-only)
app.post("/api/seed", authenticate, async (_req: Request, res: Response) => {
  try {
    const summary = await seedWebsiteData({ verbose: true });
    res.status(200).json({
      success: true,
      message: "Authentic website content seeded successfully",
      summary,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Seeding failed",
      ...(process.env.NODE_ENV !== "production" ? { error: err.message } : {}),
    });
  }
});

// Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/banners", bannersRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/sub-services", subServicesRoutes);
app.use("/api/client-logos", clientLogosRoutes);
app.use("/api/team-members", teamMembersRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/blog-categories", blogCategoriesRoutes);
app.use("/api/blogs", blogsRoutes);
app.use("/api/faqs", faqsRoutes);
app.use("/api/careers", careersRoutes);
app.use("/api/enquiries", enquiriesRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/pages", pagesRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/navigation", navigationRoutes);

// 404 Route Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized Error Handler
app.use(errorHandler);

export default app;
