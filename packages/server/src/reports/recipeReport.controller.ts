import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  createRecipeReport,
  listRecipeReports,
  setRecipeReportStatus,
} from "./recipeReport.service.js";

const ERRORS: Record<string, [number, string]> = {
  REPORT_REASON_INVALID: [400, "Choose a reason for the report."],
  REPORT_ALREADY_OPEN: [409, "You have already reported this recipe."],
  REPORT_NOT_FOUND: [404, "Report not found."],
  REPORT_STATUS_INVALID: [400, "Choose a valid status."],
  RECIPE_NOT_FOUND: [404, "Recipe not found."],
  REPORT_LIMIT_REACHED: [429, "You have sent several reports today. Try again tomorrow."],
};

const fail = (res: Response, error: unknown, fallback: string) => {
  if (error instanceof Error && ERRORS[error.message]) {
    const [status, message] = ERRORS[error.message];
    res.status(status).json({ success: false, message });
    return;
  }

  console.error(fallback, error);
  res.status(500).json({ success: false, message: fallback });
};

export const reportRecipeController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const report = await createRecipeReport(
      req.user!.userId,
      String(req.params.id),
      req.body?.reason,
      req.body?.details,
    );

    res.status(201).json({ success: true, report });
  } catch (error) {
    fail(res, error, "Unable to send the report.");
  }
};

export const listRecipeReportsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const status =
      typeof req.query.status === "string" ? req.query.status : "open";
    const result = await listRecipeReports(status);

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    fail(res, error, "Unable to load recipe reports.");
  }
};

export const setRecipeReportStatusController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const report = await setRecipeReportStatus(
      req.user!.userId,
      String(req.params.id),
      req.body?.status,
    );

    res.status(200).json({ success: true, report });
  } catch (error) {
    fail(res, error, "Unable to update the report.");
  }
};
