import pool from "../config/database.js";
import type { CreateContactMessageInput } from "./contact.types.js";

export const createContactMessage = async (
  input: CreateContactMessageInput,
) => {
  const result = await pool.query(
    `
      INSERT INTO contact_messages (
        name,
        email,
        subject,
        message
      )
      VALUES ($1, $2, $3, $4)
      RETURNING
        id,
        created_at
    `,
    [
      input.name.trim(),
      input.email.trim().toLowerCase(),
      input.subject.trim(),
      input.message.trim(),
    ],
  );

  return result.rows[0];
};
const CONTACT_STATUSES = ["new", "read", "replied", "archived"] as const;

export type ContactStatus = (typeof CONTACT_STATUSES)[number];

export const isContactStatus = (value: string): value is ContactStatus =>
  (CONTACT_STATUSES as readonly string[]).includes(value);

export const getContactMessages = async (status?: string) => {
  const filter = status && isContactStatus(status) ? status : null;

  const messages = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        subject,
        message,
        status,
        created_at
      FROM contact_messages
      WHERE ($1::text IS NULL OR status = $1)
      ORDER BY created_at DESC
      LIMIT 200
    `,
    [filter],
  );

  const counts = await pool.query(
    `
      SELECT status, COUNT(*)::int AS count
      FROM contact_messages
      GROUP BY status
    `,
  );

  return {
    messages: messages.rows,
    counts: counts.rows,
  };
};

export const updateContactMessageStatus = async (
  id: string,
  status: ContactStatus,
) => {
  const result = await pool.query(
    `
      UPDATE contact_messages
      SET status = $2
      WHERE id = $1
      RETURNING
        id,
        name,
        email,
        subject,
        message,
        status,
        created_at
    `,
    [id, status],
  );

  return result.rows[0] ?? null;
};
