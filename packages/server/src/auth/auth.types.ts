export type UserRole = "user" | "chef" | "admin" | "employer";
export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: "user" | "chef" | "employer";
  employer?: {
    orgName?: unknown;
    orgType?: unknown;
    city?: unknown;
    country?: unknown;
    website?: unknown;
    description?: unknown;
  };
  country?: string | null;
  marketingSourceId: string;
  marketingOtherDetails?: string | null;
}
export interface LoginInput {
  email: string;
  password: string;
}
