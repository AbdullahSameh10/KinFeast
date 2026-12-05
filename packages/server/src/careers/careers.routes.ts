import { Router } from "express";

import { authenticateToken, requireRole } from "../auth/auth.middleware.js";
import * as c from "./careers.controller.js";

const router = Router();

// public, read-only
router.get("/jobs", c.listJobsController);
router.get("/jobs/:slug", c.getJobController);

// any signed-in account can turn hiring on (admin approves it)
router.get("/employer/me", authenticateToken, c.getEmployerMeController);
router.put("/employer/me", authenticateToken, c.saveEmployerMeController);

// hiring side: ownership is enforced in the queries (employer_id = caller)
router.get("/employer/jobs", authenticateToken, c.listMyJobsController);
router.post("/employer/jobs", authenticateToken, c.createJobController);
router.get("/employer/jobs/:id", authenticateToken, c.getMyJobController);
router.patch("/employer/jobs/:id", authenticateToken, c.updateJobController);
router.get(
  "/employer/jobs/:id/applications",
  authenticateToken,
  c.listApplicationsController,
);
router.patch(
  "/employer/applications/:id/status",
  authenticateToken,
  c.setApplicationStatusController,
);

// chefs apply
router.post(
  "/jobs/:slug/apply",
  authenticateToken,
  requireRole("chef"),
  c.applyController,
);
router.get(
  "/my-applications",
  authenticateToken,
  requireRole("chef"),
  c.myApplicationsController,
);
router.delete(
  "/applications/:id",
  authenticateToken,
  requireRole("chef"),
  c.withdrawController,
);

// admin approval of hiring profiles
router.get(
  "/admin/employers",
  authenticateToken,
  requireRole("admin"),
  c.adminListEmployersController,
);
router.patch(
  "/admin/employers/:userId/approval",
  authenticateToken,
  requireRole("admin"),
  c.adminSetApprovalController,
);

export default router;
