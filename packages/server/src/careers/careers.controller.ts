import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import * as svc from "./careers.service.js";
import { createNotification } from "../notifications/notification.service.js";

const ERRORS: Record<string, [number, string]> = {
  EMPLOYER_DETAILS_INVALID: [400, "Organization name and type are required."],
  EMPLOYER_PROFILE_REQUIRED: [403, "Activate hiring on your account first."],
  EMPLOYER_NOT_APPROVED: [403, "Your hiring profile is waiting for approval."],
  EMPLOYER_NOT_FOUND: [404, "Employer profile not found."],
  JOB_TITLE_REQUIRED: [400, "Job title is required."],
  JOB_DESCRIPTION_REQUIRED: [400, "Job description is required."],
  JOB_TYPE_INVALID: [400, "Choose a valid employment type."],
  JOB_STATUS_INVALID: [400, "Invalid job status."],
  JOB_DATE_INVALID: [400, "Invalid closing date."],
  INVALID_SALARY: [400, "Invalid salary values."],
  NOTHING_TO_UPDATE: [400, "Nothing to update."],
  JOB_NOT_FOUND: [404, "Job not found."],
  APPLICATION_NOT_FOUND: [404, "Application not found."],
  APPLICATION_STATUS_INVALID: [400, "Invalid application status."],
  COVER_MESSAGE_TOO_SHORT: [
    400,
    "Write a short message (at least 20 characters) to the employer.",
  ],
  CANNOT_APPLY_OWN_JOB: [400, "You cannot apply to your own job."],
  ALREADY_APPLIED: [409, "You already applied to this job."],
};

function param(req: Request, name: string): string {
  const value = req.params[name];
  return typeof value === "string" ? value : "";
}

function authed(req: Request, res: Response): string | null {
  const user = (req as AuthenticatedRequest).user;
  if (!user) {
    res.status(401).json({ success: false, message: "Authentication required." });
    return null;
  }
  return user.userId;
}

function fail(res: Response, error: unknown): void {
  if (error instanceof Error && ERRORS[error.message]) {
    const [status, message] = ERRORS[error.message];
    res.status(status).json({ success: false, message });
    return;
  }
  console.error("Careers error:", error);
  res.status(500).json({ success: false, message: "Something went wrong." });
}

type Handler = (req: Request, res: Response) => Promise<void>;

const wrap =
  (fn: Handler) =>
  async (req: Request, res: Response): Promise<void> => {
    try {
      await fn(req, res);
    } catch (error) {
      fail(res, error);
    }
  };

/* public */
export const listJobsController = wrap(async (req, res) => {
  const q = req.query;
  const data = await svc.listOpenJobs({
    search: typeof q.search === "string" ? q.search : undefined,
    type: typeof q.type === "string" ? q.type : undefined,
    remote: q.remote === "true",
    page: Number(q.page) || 1,
    limit: Number(q.limit) || 12,
  });
  res.status(200).json({ success: true, ...data });
});

export const getJobController = wrap(async (req, res) => {
  const job = await svc.getOpenJobBySlug(param(req, "slug"));
  if (!job) {
    res.status(404).json({ success: false, message: "Job not found." });
    return;
  }
  res.status(200).json({ success: true, job });
});

/* any signed-in account: hiring profile */
export const getEmployerMeController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const profile = await svc.getEmployerProfile(userId);
  res.status(200).json({ success: true, profile });
});

export const saveEmployerMeController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const profile = await svc.upsertEmployerProfile(userId, req.body ?? {});
  res.status(200).json({ success: true, profile });
});

/* employer: jobs */
export const listMyJobsController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  res.status(200).json({ success: true, jobs: await svc.listMyJobs(userId) });
});

export const createJobController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const job = await svc.createJob(userId, req.body ?? {});
  res.status(201).json({ success: true, job });
});

export const getMyJobController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const job = await svc.getMyJob(userId, param(req, "id"));
  if (!job) {
    res.status(404).json({ success: false, message: "Job not found." });
    return;
  }
  res.status(200).json({ success: true, job });
});

export const updateJobController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const job = await svc.updateJob(userId, param(req, "id"), req.body ?? {});
  res.status(200).json({ success: true, job });
});

export const listApplicationsController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const data = await svc.listApplicationsForJob(userId, param(req, "id"));
  res.status(200).json({ success: true, ...data });
});

export const setApplicationStatusController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const application = await svc.setApplicationStatus(
    userId,
    param(req, "id"),
    (req.body ?? {}).status,
  );
  await createNotification({
    userId: application.chef_id,
    type: "application_status",
    metadata: {
      status: application.status,
      jobTitle: application.title,
      jobSlug: application.slug ?? null,
      applicationId: application.id,
    },
  });
  res.status(200).json({ success: true, application });
});

/* chef */
export const applyController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const application = await svc.applyToJob(
    userId,
    param(req, "slug"),
    (req.body ?? {}).message,
  );
  res.status(201).json({ success: true, application });
});

export const myApplicationsController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  res.status(200).json({
    success: true,
    applications: await svc.listMyApplications(userId),
  });
});

export const withdrawController = wrap(async (req, res) => {
  const userId = authed(req, res);
  if (!userId) return;
  const application = await svc.withdrawApplication(userId, param(req, "id"));
  res.status(200).json({ success: true, application });
});

/* admin */
export const adminListEmployersController = wrap(async (_req, res) => {
  res.status(200).json({
    success: true,
    employers: await svc.listEmployerProfilesForAdmin(),
  });
});

export const adminSetApprovalController = wrap(async (req, res) => {
  const approved = (req.body ?? {}).approved === true;
  const employer = await svc.setEmployerApproval(param(req, "userId"), approved);
  res.status(200).json({ success: true, employer });
});
