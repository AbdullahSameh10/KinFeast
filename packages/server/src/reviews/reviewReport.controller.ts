import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  getReviewReports,
  isReviewReportReason,
  isReviewReportStatus,
  reportReview,
  updateReviewReportStatus,
} from "./reviewReport.service.js";

export const reportReviewController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Authentication required." });

      return;
    }

    const reviewId = String(req.params.id ?? "").trim();
    const body = req.body as { reason?: string; note?: string };
    const reason = String(body.reason ?? "").trim();
    const note = typeof body.note === "string" ? body.note.trim().slice(0, 500) : "";

    if (!/^\d+$/.test(reviewId)) {
      res.status(400).json({ success: false, message: "A valid review id is required." });

      return;
    }

    if (!isReviewReportReason(reason)) {
      res.status(400).json({
        success: false,
        message: "Choose why you are reporting this review.",
      });

      return;
    }

    const report = await reportReview(
      reviewId,
      req.user.userId,
      reason,
      note || null,
    );

    res.status(201).json({
      success: true,
      message: report
        ? "Thanks, our team will look at it."
        : "You already reported this review.",
      report,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";

    if (message === "REVIEW_NOT_FOUND") {
      res.status(404).json({ success: false, message: "That review no longer exists." });

      return;
    }

    if (message === "CANNOT_REPORT_OWN_REVIEW") {
      res.status(400).json({ success: false, message: "You cannot report your own review." });

      return;
    }

    console.error("Report review error:", error);

    res.status(500).json({ success: false, message: "Unable to report that review." });
  }
};

export const getReviewReportsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const status = typeof req.query.status === "string" ? req.query.status : "";
    const inbox = await getReviewReports(status);

    res.status(200).json({ success: true, ...inbox });
  } catch (error) {
    console.error("Review reports error:", error);

    res.status(500).json({ success: false, message: "Unable to load review reports." });
  }
};

export const updateReviewReportStatusController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = String(req.params.id ?? "").trim();
    const status = String((req.body as { status?: string }).status ?? "").trim();

    if (!/^\d+$/.test(id) || !isReviewReportStatus(status)) {
      res.status(400).json({ success: false, message: "A valid id and status are required." });

      return;
    }

    const report = await updateReviewReportStatus(id, status);

    if (!report) {
      res.status(404).json({ success: false, message: "That report no longer exists." });

      return;
    }

    res.status(200).json({ success: true, report });
  } catch (error) {
    console.error("Review report status error:", error);

    res.status(500).json({ success: false, message: "Unable to update that report." });
  }
};
