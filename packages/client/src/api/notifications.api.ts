import apiClient from "./client";

export type NotificationType =
  | "recipe_approved"
  | "recipe_rejected"
  | "application_status"
  | "announcement";

export interface AppNotification {
  id: string;
  type: NotificationType;
  recipe_id: string | null;
  metadata: {
    recipeTitle?: string | null;
    recipeSlug?: string | null;
    rating?: number | null;
    status?: string | null;
    jobTitle?: string | null;
    jobSlug?: string | null;
    applicationId?: string | null;
    title?: string | null;
    message?: string | null;
  };
  read_at: string | null;
  created_at: string;
  actor_name: string | null;
  actor_username: string | null;
  actor_image: string | null;
}

export interface NotificationsPage {
  notifications: AppNotification[];
  unread: number;
  hasMore: boolean;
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

export const getNotifications = async (options?: {
  unreadOnly?: boolean;
  before?: string | null;
}): Promise<NotificationsPage> => {
  try {
    const response = await apiClient.get("/notifications", {
      params: {
        unread: options?.unreadOnly ? "true" : undefined,
        before: options?.before ?? undefined,
      },
    });

    return {
      notifications: response.data.notifications ?? [],
      unread: response.data.unread ?? 0,
      hasMore: response.data.hasMore === true,
    };
  } catch (error) {
    throw readError(error, "Unable to load your notifications.");
  }
};

export const getUnreadNotificationCount = async (): Promise<number> => {
  const response = await apiClient.get("/notifications/unread-count");

  return Number(response.data.unread) || 0;
};

export const markNotificationRead = async (id: string): Promise<number> => {
  const response = await apiClient.patch(`/notifications/${id}/read`);

  return Number(response.data.unread) || 0;
};

export const markAllNotificationsRead = async (): Promise<void> => {
  await apiClient.patch("/notifications/read-all");
};
