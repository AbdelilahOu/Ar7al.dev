import { ORPCError } from "@orpc/server";
import { env } from "cloudflare:workers";
import { z } from "zod";

import { procedure } from "../..";

export const CONTACT_ROLES = ["full-time", "contract", "freelance", "advisory", "other"] as const;

const ROLE_LABELS: Record<(typeof CONTACT_ROLES)[number], string> = {
  "full-time": "Full-time role",
  contract: "Contract",
  freelance: "Freelance project",
  advisory: "Advisory / Consulting",
  other: "Other",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const send = procedure
  .route({ method: "POST", path: "/contact" })
  .input(
    z.object({
      role: z.enum(CONTACT_ROLES),
      name: z.string().trim().min(1, "Name is required").max(100),
      email: z.email("Please enter a valid email address").max(200),
      company: z.string().trim().max(120).optional(),
      message: z
        .string()
        .trim()
        .min(10, "Please write at least 10 characters")
        .max(4000, "Message is too long"),
      website: z.string().max(200).optional(),
    }),
  )
  .handler(async ({ input, context }) => {
    // Silent no-op for honeypot spam submissions
    if (input.website && input.website.trim().length > 0) {
      return { ok: true as const };
    }

    const key = context.ip ? `contact:${context.ip}` : `contact:${input.email.toLowerCase()}`;
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key });

    if (!success) {
      throw new ORPCError("TOO_MANY_REQUESTS", {
        message: "Too many messages sent. Please wait a minute and try again.",
      });
    }

    const roleLabel = ROLE_LABELS[input.role];
    const companyLine = input.company ? ` (${input.company})` : "";
    const subject = `[${roleLabel}] Message from ${input.name}${companyLine}`;

    const text = [
      `Role: ${roleLabel}`,
      `From: ${input.name} <${input.email}>`,
      input.company ? `Company: ${input.company}` : null,
      "",
      input.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const html = `
      <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #1d1b17; line-height: 1.6; max-width: 600px;">
        <p style="margin: 0 0 12px; font-size: 13px; color: #787268;">NEW MESSAGE FROM AR7AL.DEV</p>
        <table style="border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
          <tr>
            <td style="padding: 4px 16px 4px 0; color: #787268;">Role</td>
            <td style="padding: 4px 0;"><strong>${escapeHtml(roleLabel)}</strong></td>
          </tr>
          <tr>
            <td style="padding: 4px 16px 4px 0; color: #787268;">From</td>
            <td style="padding: 4px 0;">${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</td>
          </tr>
          ${
            input.company
              ? `<tr><td style="padding: 4px 16px 4px 0; color: #787268;">Company</td><td style="padding: 4px 0;">${escapeHtml(input.company)}</td></tr>`
              : ""
          }
        </table>
        <div style="padding: 16px; background: #f5f2eb; border: 1px solid #dcd7cc; border-radius: 6px; white-space: pre-wrap; font-size: 14px;">${escapeHtml(input.message)}</div>
      </div>
    `.trim();

    try {
      await env.EMAIL.send({
        from: "contact@ar7al.dev",
        to: "abdelilah4dev@gmail.com",
        replyTo: input.email,
        subject,
        text,
        html,
      });
    } catch (error) {
      const details =
        error instanceof Error
          ? {
              name: error.name,
              message: error.message,
              code: (error as { code?: unknown }).code,
              cause: (error as { cause?: unknown }).cause,
            }
          : { raw: String(error) };
      console.error("Cloudflare Email Sending failed:", JSON.stringify(details));
      throw new ORPCError("INTERNAL_SERVER_ERROR", {
        message:
          "Could not send your message right now. Please try again or email abdelilah4dev@gmail.com.",
      });
    }

    return { ok: true as const };
  });
