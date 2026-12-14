import { randomBytes } from "node:crypto";
import pool from "../config/database.js";

export const ORG_TYPES = [
  "restaurant",
  "cooking_channel",
  "brand",
  "other",
] as const;

export const EMPLOYMENT_TYPES = [
  "full_time",
  "part_time",
  "contract",
  "freelance",
  "internship",
] as const;

export const JOB_STATUSES = ["draft", "open", "closed"] as const;

export const APPLICATION_STATUSES = [
  "viewed",
  "shortlisted",
  "rejected",
  "hired",
] as const;

export interface EmployerProfileInput {
  orgName?: unknown;
  orgType?: unknown;
  city?: unknown;
  country?: unknown;
  website?: unknown;
  description?: unknown;
}

export interface JobInput {
  title?: unknown;
  description?: unknown;
  requirements?: unknown;
  employmentType?: unknown;
  location?: unknown;
  isRemote?: unknown;
  salaryMin?: unknown;
  salaryMax?: unknown;
  salaryCurrency?: unknown;
  status?: unknown;
  closesAt?: unknown;
}

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const clean = value.trim();
  return clean ? clean.slice(0, max) : null;
}

function oneOf<T extends string>(
  value: unknown,
  list: readonly T[],
): T | null {
  return typeof value === "string" &&
    (list as readonly string[]).includes(value)
    ? (value as T)
    : null;
}

function intOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > 100_000_000) {
    throw new Error("INVALID_SALARY");
  }
  return n;
}

function cleanWebsite(value: unknown): string | null {
  const raw = text(value, 300);
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function parseEmployerProfile(input: EmployerProfileInput) {
  const orgName = text(input.orgName, 150);
  const orgType = oneOf(input.orgType, ORG_TYPES);

  if (!orgName || !orgType) {
    throw new Error("EMPLOYER_DETAILS_INVALID");
  }

  return {
    orgName,
    orgType,
    city: text(input.city, 100),
    country: text(input.country, 100),
    website: cleanWebsite(input.website),
    description: text(input.description, 2000),
  };
}

function slugify(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "job"}-${randomBytes(3).toString("hex")}`;
}

/* ---------- employer profile ---------- */

export const getEmployerProfile = async (userId: string) => {
  const result = await pool.query(
    `SELECT user_id, org_name, org_type, city, country, website,
            description, approved, created_at
     FROM employer_profiles WHERE user_id = $1`,
    [userId],
  );
  return result.rows[0] ?? null;
};

export const upsertEmployerProfile = async (
  userId: string,
  input: EmployerProfileInput,
) => {
  const p = parseEmployerProfile(input);
  const result = await pool.query(
    `INSERT INTO employer_profiles
       (user_id, org_name, org_type, city, country, website, description)
     VALUES ($1,$2,$3,$4,$5,$6,$7)
     ON CONFLICT (user_id) DO UPDATE SET
       org_name = EXCLUDED.org_name,
       org_type = EXCLUDED.org_type,
       city = EXCLUDED.city,
       country = EXCLUDED.country,
       website = EXCLUDED.website,
       description = EXCLUDED.description
     RETURNING user_id, org_name, org_type, city, country, website,
               description, approved, created_at`,
    [userId, p.orgName, p.orgType, p.city, p.country, p.website, p.description],
  );
  return result.rows[0];
};

async function requireApprovedEmployer(userId: string) {
  const profile = await getEmployerProfile(userId);
  if (!profile) throw new Error("EMPLOYER_PROFILE_REQUIRED");
  if (!profile.approved) throw new Error("EMPLOYER_NOT_APPROVED");
  return profile;
}

/* ---------- public jobs ---------- */

const PUBLIC_JOB_FIELDS = `
  j.id, j.title, j.slug, j.description, j.requirements,
  j.employment_type, j.location, j.is_remote,
  j.salary_min, j.salary_max, j.salary_currency,
  j.created_at, j.closes_at,
  ep.org_name, ep.org_type, ep.city AS org_city,
  ep.country AS org_country, ep.website AS org_website,
  ep.description AS org_description
`;

const PUBLIC_JOB_FROM = `
  FROM jobs j
  JOIN employer_profiles ep ON ep.user_id = j.employer_id
  WHERE j.status = 'open'
    AND ep.approved = TRUE
    AND (j.closes_at IS NULL OR j.closes_at > NOW())
`;

export const listOpenJobs = async (query: {
  search?: string;
  type?: string;
  remote?: boolean;
  page?: number;
  limit?: number;
}) => {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(Math.max(1, query.limit ?? 12), 50);
  const values: unknown[] = [];
  let extra = "";

  if (query.search?.trim()) {
    values.push(`%${query.search.trim()}%`);
    extra += ` AND (j.title ILIKE $${values.length}
      OR ep.org_name ILIKE $${values.length}
      OR j.location ILIKE $${values.length})`;
  }
  const type = oneOf(query.type, EMPLOYMENT_TYPES);
  if (type) {
    values.push(type);
    extra += ` AND j.employment_type = $${values.length}`;
  }
  if (query.remote) {
    extra += ` AND j.is_remote = TRUE`;
  }

  const total = await pool.query(
    `SELECT COUNT(*)::int AS n ${PUBLIC_JOB_FROM} ${extra}`,
    values,
  );

  const rows = await pool.query(
    `SELECT ${PUBLIC_JOB_FIELDS} ${PUBLIC_JOB_FROM} ${extra}
     ORDER BY j.created_at DESC
     LIMIT ${limit} OFFSET ${(page - 1) * limit}`,
    values,
  );

  const n = total.rows[0].n as number;
  return {
    jobs: rows.rows,
    pagination: { page, limit, total: n, totalPages: Math.ceil(n / limit) },
  };
};

export const getOpenJobBySlug = async (slug: string) => {
  const result = await pool.query(
    `SELECT ${PUBLIC_JOB_FIELDS} ${PUBLIC_JOB_FROM} AND j.slug = $1`,
    [slug],
  );
  return result.rows[0] ?? null;
};

/* ---------- employer: manage jobs ---------- */

export const listMyJobs = async (userId: string) => {
  const result = await pool.query(
    `SELECT j.id, j.title, j.slug, j.employment_type, j.location,
            j.is_remote, j.status, j.created_at, j.closes_at,
            (SELECT COUNT(*)::int FROM job_applications a
             WHERE a.job_id = j.id AND a.status <> 'withdrawn')
              AS application_count
     FROM jobs j WHERE j.employer_id = $1
     ORDER BY j.created_at DESC`,
    [userId],
  );
  return result.rows;
};

function parseJob(input: JobInput, partial: boolean) {
  const out: Record<string, unknown> = {};
  const title = text(input.title, 150);
  const description = text(input.description, 8000);

  if (!partial || input.title !== undefined) {
    if (!title) throw new Error("JOB_TITLE_REQUIRED");
    out.title = title;
  }
  if (!partial || input.description !== undefined) {
    if (!description) throw new Error("JOB_DESCRIPTION_REQUIRED");
    out.description = description;
  }
  if (!partial || input.employmentType !== undefined) {
    const type = oneOf(input.employmentType, EMPLOYMENT_TYPES);
    if (!type) throw new Error("JOB_TYPE_INVALID");
    out.employment_type = type;
  }
  if (input.requirements !== undefined)
    out.requirements = text(input.requirements, 4000);
  if (input.location !== undefined)
    out.location = text(input.location, 150);
  if (input.isRemote !== undefined) out.is_remote = input.isRemote === true;
  if (input.salaryMin !== undefined) out.salary_min = intOrNull(input.salaryMin);
  if (input.salaryMax !== undefined) out.salary_max = intOrNull(input.salaryMax);
  if (input.salaryCurrency !== undefined) {
    const c = text(input.salaryCurrency, 3)?.toUpperCase() ?? null;
    if (c && !/^[A-Z]{3}$/.test(c)) throw new Error("INVALID_SALARY");
    out.salary_currency = c;
  }
  if (input.status !== undefined) {
    const s = oneOf(input.status, JOB_STATUSES);
    if (!s) throw new Error("JOB_STATUS_INVALID");
    out.status = s;
  }
  if (input.closesAt !== undefined) {
    if (input.closesAt === null || input.closesAt === "") {
      out.closes_at = null;
    } else {
      const d = new Date(String(input.closesAt));
      if (Number.isNaN(d.getTime())) throw new Error("JOB_DATE_INVALID");
      out.closes_at = d.toISOString();
    }
  }
  const min = out.salary_min as number | null | undefined;
  const max = out.salary_max as number | null | undefined;
  if (min != null && max != null && min > max) {
    throw new Error("INVALID_SALARY");
  }
  return out;
}

export const createJob = async (userId: string, input: JobInput) => {
  await requireApprovedEmployer(userId);
  const f = parseJob(input, false);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const result = await pool.query(
        `INSERT INTO jobs
           (employer_id, title, slug, description, requirements,
            employment_type, location, is_remote, salary_min, salary_max,
            salary_currency, status, closes_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         RETURNING id, title, slug, status`,
        [
          userId,
          f.title,
          slugify(f.title as string),
          f.description,
          f.requirements ?? null,
          f.employment_type,
          f.location ?? null,
          f.is_remote ?? false,
          f.salary_min ?? null,
          f.salary_max ?? null,
          f.salary_currency ?? null,
          f.status ?? "open",
          f.closes_at ?? null,
        ],
      );
      return result.rows[0];
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code !== "23505" || attempt === 2) throw error;
    }
  }
  throw new Error("JOB_CREATE_FAILED");
};

export const getMyJob = async (userId: string, jobId: string) => {
  const result = await pool.query(
    `SELECT id, title, slug, description, requirements, employment_type,
            location, is_remote, salary_min, salary_max, salary_currency,
            status, closes_at, created_at
     FROM jobs WHERE id = $1 AND employer_id = $2`,
    [jobId, userId],
  );
  return result.rows[0] ?? null;
};

export const updateJob = async (
  userId: string,
  jobId: string,
  input: JobInput,
) => {
  const f = parseJob(input, true);
  const keys = Object.keys(f);
  if (keys.length === 0) throw new Error("NOTHING_TO_UPDATE");
  if (f.status === "open") await requireApprovedEmployer(userId);

  const sets = keys.map((k, i) => `${k} = $${i + 3}`);
  const result = await pool.query(
    `UPDATE jobs SET ${sets.join(", ")}, updated_at = NOW()
     WHERE id = $1 AND employer_id = $2
     RETURNING id, title, slug, status`,
    [jobId, userId, ...keys.map((k) => f[k])],
  );
  if (result.rows.length === 0) throw new Error("JOB_NOT_FOUND");
  return result.rows[0];
};

/* ---------- employer: applications ---------- */

export const listApplicationsForJob = async (
  userId: string,
  jobId: string,
) => {
  const job = await pool.query(
    `SELECT id, title, slug, status FROM jobs
     WHERE id = $1 AND employer_id = $2`,
    [jobId, userId],
  );
  if (job.rows.length === 0) throw new Error("JOB_NOT_FOUND");

  const result = await pool.query(
    `SELECT
       a.id, a.cover_message, a.status, a.created_at,
       u.id AS chef_id, u.name, u.username, u.profile_image, u.bio,
       u.title, u.location, u.specialties, u.experience_years,
       u.contact_email,
       (SELECT COUNT(*)::int FROM follows f
         WHERE f.following_id = u.id) AS follower_count,
       (SELECT COUNT(*)::int FROM recipes r
         WHERE r.author_id = u.id AND r.status = 'published')
         AS published_count,
       (SELECT COUNT(*)::int FROM recipe_likes l
         JOIN recipes r ON r.id = l.recipe_id
         WHERE r.author_id = u.id AND r.status = 'published')
         AS total_likes,
       (SELECT COUNT(*)::int FROM recipe_reviews rv
         JOIN recipes r ON r.id = rv.recipe_id
         WHERE r.author_id = u.id AND r.status = 'published')
         AS review_count,
       (SELECT ROUND(AVG(rv.rating)::numeric, 1) FROM recipe_reviews rv
         JOIN recipes r ON r.id = rv.recipe_id
         WHERE r.author_id = u.id AND r.status = 'published')
         AS average_rating,
       COALESCE((
         SELECT json_agg(x) FROM (
           SELECT r.title, r.slug, r.recipe_image
           FROM recipes r
           WHERE r.author_id = u.id AND r.status = 'published'
           ORDER BY r.created_at DESC LIMIT 6
         ) x
       ), '[]'::json) AS latest_recipes
     FROM job_applications a
     JOIN users u ON u.id = a.chef_id
     WHERE a.job_id = $1 AND a.status <> 'withdrawn'
     ORDER BY a.created_at DESC`,
    [jobId],
  );

  return { job: job.rows[0], applications: result.rows };
};

export const setApplicationStatus = async (
  userId: string,
  applicationId: string,
  status: unknown,
) => {
  const next = oneOf(status, APPLICATION_STATUSES);
  if (!next) throw new Error("APPLICATION_STATUS_INVALID");

  const result = await pool.query(
    `UPDATE job_applications a
     SET status = $3, updated_at = NOW()
     FROM jobs j
     WHERE a.id = $1 AND a.job_id = j.id AND j.employer_id = $2
       AND a.status <> 'withdrawn'
     RETURNING a.id, a.status, a.chef_id, j.title, j.slug`,
    [applicationId, userId, next],
  );
  if (result.rows.length === 0) throw new Error("APPLICATION_NOT_FOUND");
  return result.rows[0];
};

/* ---------- chef: apply ---------- */

export const applyToJob = async (
  chefId: string,
  slug: string,
  message: unknown,
) => {
  const cover = text(message, 2000);
  if (!cover || cover.length < 20) {
    throw new Error("COVER_MESSAGE_TOO_SHORT");
  }

  const job = await pool.query(
    `SELECT j.id, j.employer_id ${PUBLIC_JOB_FROM} AND j.slug = $1`,
    [slug],
  );
  if (job.rows.length === 0) throw new Error("JOB_NOT_FOUND");
  if (String(job.rows[0].employer_id) === String(chefId)) {
    throw new Error("CANNOT_APPLY_OWN_JOB");
  }

  const result = await pool.query(
    `INSERT INTO job_applications (job_id, chef_id, cover_message)
     VALUES ($1, $2, $3)
     ON CONFLICT (job_id, chef_id) DO UPDATE SET
       cover_message = EXCLUDED.cover_message,
       status = 'submitted',
       updated_at = NOW()
     WHERE job_applications.status = 'withdrawn'
     RETURNING id, status, created_at`,
    [job.rows[0].id, chefId, cover],
  );
  if (result.rows.length === 0) throw new Error("ALREADY_APPLIED");
  return result.rows[0];
};

export const listMyApplications = async (chefId: string) => {
  const result = await pool.query(
    `SELECT a.id, a.status, a.created_at, a.cover_message,
            j.id AS job_id, j.title, j.slug, j.status AS job_status,
            ep.org_name
     FROM job_applications a
     JOIN jobs j ON j.id = a.job_id
     JOIN employer_profiles ep ON ep.user_id = j.employer_id
     WHERE a.chef_id = $1
     ORDER BY a.created_at DESC`,
    [chefId],
  );
  return result.rows;
};

export const withdrawApplication = async (
  chefId: string,
  applicationId: string,
) => {
  const result = await pool.query(
    `UPDATE job_applications
     SET status = 'withdrawn', updated_at = NOW()
     WHERE id = $1 AND chef_id = $2 AND status <> 'withdrawn'
     RETURNING id, status`,
    [applicationId, chefId],
  );
  if (result.rows.length === 0) throw new Error("APPLICATION_NOT_FOUND");
  return result.rows[0];
};

/* ---------- admin ---------- */

export const listEmployerProfilesForAdmin = async () => {
  const result = await pool.query(
    `SELECT ep.user_id, ep.org_name, ep.org_type, ep.city, ep.country,
            ep.website, ep.description, ep.approved, ep.created_at,
            u.name, u.email, u.role,
            (SELECT COUNT(*)::int FROM jobs j
             WHERE j.employer_id = ep.user_id) AS job_count
     FROM employer_profiles ep
     JOIN users u ON u.id = ep.user_id
     ORDER BY ep.approved ASC, ep.created_at DESC`,
  );
  return result.rows;
};

export const setEmployerApproval = async (
  userId: string,
  approved: boolean,
) => {
  const result = await pool.query(
    `UPDATE employer_profiles SET approved = $2
     WHERE user_id = $1 RETURNING user_id, approved`,
    [userId, approved],
  );
  if (result.rows.length === 0) throw new Error("EMPLOYER_NOT_FOUND");
  return result.rows[0];
};
