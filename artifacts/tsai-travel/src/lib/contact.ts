export type ContactInquiry = {
  name: string;
  email: string;
  message: string;
  destination?: string;
  timing?: string;
  packageName?: string;
  source?: string;
};

export async function submitContactInquiry(inquiry: ContactInquiry): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inquiry),
  });

  let body: { ok?: boolean; error?: string } | null = null;
  try {
    body = (await response.json()) as { ok?: boolean; error?: string };
  } catch {
    // Treat non-JSON responses, including SPA fallbacks, as delivery failures.
  }

  if (!response.ok) {
    let errorMessage = "Something went wrong. Please try again shortly.";
    if (body?.error) errorMessage = body.error;
    throw new Error(errorMessage);
  }

  if (body?.ok !== true) {
    throw new Error("Something went wrong. Please try again shortly.");
  }
}