import apiClient from "./client";

export interface NewsletterSubscribeResponse {
  success: boolean;
  alreadySubscribed?: boolean;
  message: string;
}

export const subscribeToNewsletter = async (
  email: string,
): Promise<NewsletterSubscribeResponse> => {
  const response = await apiClient.post<NewsletterSubscribeResponse>(
    "/newsletter/subscribe",
    { email, source: "footer" },
  );

  return response.data;
};
