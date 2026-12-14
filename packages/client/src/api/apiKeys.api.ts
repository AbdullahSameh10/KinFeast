import apiClient from "./client";

export interface ApiKey {
  id: string;
  name: string;
  key_prefix: string;
  plan: string;
  scopes: string[];
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
  used_today: number;
  daily_limit: number;
  remaining_today: number;
  total_requests: number;
}

export interface AdminApiKey extends ApiKey {
  user_id: string;
  owner_name: string;
  owner_email: string;
  owner_role: string;
}

const readError = (error: unknown, fallback: string): Error => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: { data?: { message?: unknown } } }).response
      ?.data?.message === "string"
  ) {
    return new Error(
      (error as { response: { data: { message: string } } }).response.data.message,
    );
  }

  return new Error(fallback);
};

export const getMyApiKeys = async (): Promise<ApiKey[]> => {
  try {
    const response = await apiClient.get("/me/api-keys");

    return response.data.apiKeys ?? [];
  } catch (error) {
    throw readError(error, "Unable to load your API keys.");
  }
};

export const createMyApiKey = async (
  name: string,
): Promise<{ apiKey: ApiKey; key: string }> => {
  try {
    const response = await apiClient.post("/me/api-keys", { name });

    return { apiKey: response.data.apiKey, key: response.data.key };
  } catch (error) {
    throw readError(error, "Unable to create an API key.");
  }
};

export const revokeMyApiKey = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/me/api-keys/${id}`);
  } catch (error) {
    throw readError(error, "Unable to revoke that key.");
  }
};

export const getAdminApiKeys = async (): Promise<AdminApiKey[]> => {
  try {
    const response = await apiClient.get("/admin/api-keys");

    return response.data.apiKeys ?? [];
  } catch (error) {
    throw readError(error, "Unable to load API keys.");
  }
};
