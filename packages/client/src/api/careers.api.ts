import apiClient from "./client";

export type OrgType = "restaurant" | "cooking_channel" | "brand" | "other";

export type EmploymentType =
  | "full_time"
  | "part_time"
  | "contract"
  | "freelance"
  | "internship";

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "full_time",
  "part_time",
  "contract",
  "freelance",
  "internship",
];

export const ORG_TYPES: OrgType[] = [
  "restaurant",
  "cooking_channel",
  "brand",
  "other",
];

export interface EmployerProfile {
  user_id: string;
  org_name: string;
  org_type: OrgType;
  city: string | null;
  country: string | null;
  website: string | null;
  description: string | null;
  approved: boolean;
  created_at: string;
}

export interface EmployerProfileInput {
  orgName: string;
  orgType: OrgType;
  city?: string;
  country?: string;
  website?: string;
  description?: string;
}

export interface PublicJob {
  id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string | null;
  employment_type: EmploymentType;
  location: string | null;
  is_remote: boolean;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  created_at: string;
  closes_at: string | null;
  org_name: string;
  org_type: OrgType;
  org_city: string | null;
  org_country: string | null;
  org_website: string | null;
  org_description: string | null;
}

export interface JobPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface MyJob {
  id: string;
  title: string;
  slug: string;
  employment_type: EmploymentType;
  location: string | null;
  is_remote: boolean;
  status: "draft" | "open" | "closed";
  created_at: string;
  closes_at: string | null;
  application_count: number;
}

export interface JobInput {
  title: string;
  description: string;
  requirements?: string;
  employmentType: EmploymentType;
  location?: string;
  isRemote?: boolean;
  salaryMin?: number | string | null;
  salaryMax?: number | string | null;
  salaryCurrency?: string;
  status?: "draft" | "open" | "closed";
  closesAt?: string | null;
}

export interface MyJobDetails {
  id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string | null;
  employment_type: EmploymentType;
  location: string | null;
  is_remote: boolean;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  status: "draft" | "open" | "closed";
  closes_at: string | null;
}

export type ApplicationStatus =
  | "submitted"
  | "viewed"
  | "shortlisted"
  | "rejected"
  | "hired"
  | "withdrawn";

export interface Applicant {
  id: string;
  cover_message: string;
  status: ApplicationStatus;
  created_at: string;
  chef_id: string;
  name: string;
  username: string;
  profile_image: string | null;
  bio: string | null;
  title: string | null;
  location: string | null;
  specialties: string[] | null;
  experience_years: number | null;
  contact_email: string | null;
  follower_count: number;
  published_count: number;
  total_likes: number;
  review_count: number;
  average_rating: string | null;
  latest_recipes: {
    title: string;
    slug: string;
    recipe_image: string | null;
  }[];
}

export interface MyApplication {
  id: string;
  status: ApplicationStatus;
  created_at: string;
  cover_message: string;
  job_id: string;
  title: string;
  slug: string;
  job_status: string;
  org_name: string;
}

export interface AdminEmployer extends EmployerProfile {
  name: string;
  email: string;
  role: string;
  job_count: number;
}

export async function getJobs(params: {
  search?: string;
  type?: string;
  remote?: boolean;
  page?: number;
}) {
  const { data } = await apiClient.get<{
    jobs: PublicJob[];
    pagination: JobPagination;
  }>("/careers/jobs", {
    params: {
      search: params.search || undefined,
      type: params.type || undefined,
      remote: params.remote ? "true" : undefined,
      page: params.page ?? 1,
      limit: 10,
    },
  });
  return data;
}

export async function getJob(slug: string) {
  const { data } = await apiClient.get<{ job: PublicJob }>(
    `/careers/jobs/${encodeURIComponent(slug)}`,
  );
  return data.job;
}

export async function getEmployerProfile() {
  const { data } = await apiClient.get<{ profile: EmployerProfile | null }>(
    "/careers/employer/me",
  );
  return data.profile;
}

export async function saveEmployerProfile(input: EmployerProfileInput) {
  const { data } = await apiClient.put<{ profile: EmployerProfile }>(
    "/careers/employer/me",
    input,
  );
  return data.profile;
}

export async function getMyJobs() {
  const { data } = await apiClient.get<{ jobs: MyJob[] }>(
    "/careers/employer/jobs",
  );
  return data.jobs;
}

export async function getMyJob(id: string) {
  const { data } = await apiClient.get<{ job: MyJobDetails }>(
    `/careers/employer/jobs/${id}`,
  );
  return data.job;
}

export async function createJob(input: JobInput) {
  const { data } = await apiClient.post<{ job: { id: string; slug: string } }>(
    "/careers/employer/jobs",
    input,
  );
  return data.job;
}

export async function updateJob(id: string, input: Partial<JobInput>) {
  const { data } = await apiClient.patch<{ job: { id: string } }>(
    `/careers/employer/jobs/${id}`,
    input,
  );
  return data.job;
}

export async function getApplicants(jobId: string) {
  const { data } = await apiClient.get<{
    job: { id: string; title: string; slug: string; status: string };
    applications: Applicant[];
  }>(`/careers/employer/jobs/${jobId}/applications`);
  return data;
}

export async function setApplicationStatus(
  id: string,
  status: "viewed" | "shortlisted" | "rejected" | "hired",
) {
  await apiClient.patch(`/careers/employer/applications/${id}/status`, {
    status,
  });
}

export async function applyToJob(slug: string, message: string) {
  await apiClient.post(`/careers/jobs/${encodeURIComponent(slug)}/apply`, {
    message,
  });
}

export async function getMyApplications() {
  const { data } = await apiClient.get<{ applications: MyApplication[] }>(
    "/careers/my-applications",
  );
  return data.applications;
}

export async function withdrawApplication(id: string) {
  await apiClient.delete(`/careers/applications/${id}`);
}

export async function getAdminEmployers() {
  const { data } = await apiClient.get<{ employers: AdminEmployer[] }>(
    "/careers/admin/employers",
  );
  return data.employers;
}

export async function setEmployerApproval(userId: string, approved: boolean) {
  await apiClient.patch(`/careers/admin/employers/${userId}/approval`, {
    approved,
  });
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  const message = (
    error as { response?: { data?: { message?: unknown } } }
  )?.response?.data?.message;
  return typeof message === "string" ? message : fallback;
}
