import { Resend } from "resend";

const apiKey = () => process.env.RESEND_API_KEY?.trim() ?? "";
const fromAddress = () => process.env.MAIL_FROM?.trim() ?? "";

export const getAppUrl = (): string =>
  (process.env.APP_URL?.trim() || "https://kinfeast.vercel.app").replace(
    /\/$/,
    "",
  );

export const isMailConfigured = (): boolean =>
  apiKey().length > 0 && fromAddress().length > 0;

export interface MailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

/**
 * Sends one message through the provider. Throws when the provider is not
 * configured or rejects the message, so callers fail closed instead of
 * telling someone an email is on its way when it is not.
 */
export const sendMail = async (message: MailMessage): Promise<void> => {
  if (!isMailConfigured()) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const client = new Resend(apiKey());
  const result = await client.emails.send({
    from: fromAddress(),
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });

  if (result.error) {
    throw new Error("EMAIL_SEND_FAILED");
  }
};
