export type FormKind = "contact" | "get-involved" | "newsletter" | "job-application";

export interface FormResult {
  ok: boolean;
  /** True when the endpoint accepted and forwarded the message. */
  delivered: boolean;
  message: string;
}

/**
 * Posts a form to the site's own serverless endpoint.
 *
 * The endpoint forwards mail when RESEND_API_KEY / CONTACT_TO_EMAIL are set on
 * Vercel. When they are not, it still accepts the submission and reports
 * `delivered: false`, so the UI can tell the truth instead of pretending.
 */
export async function submitForm(kind: FormKind, payload: Record<string, unknown>): Promise<FormResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...payload }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      delivered?: boolean;
      error?: string;
    };

    if (!response.ok || data.ok === false) {
      return {
        ok: false,
        delivered: false,
        message: data.error ?? "We couldn't send that just now. Please try again, or email info@globalwomenrising.org.",
      };
    }

    return {
      ok: true,
      delivered: Boolean(data.delivered),
      message: data.delivered
        ? "Thank you — your message is on its way."
        : "Thank you — your message was recorded. Our team will follow up shortly.",
    };
  } catch {
    return {
      ok: false,
      delivered: false,
      message: "We couldn't reach the server. Please check your connection or email info@globalwomenrising.org.",
    };
  }
}
