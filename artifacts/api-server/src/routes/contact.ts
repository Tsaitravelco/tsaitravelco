import { Router, type IRouter } from "express";

const router: IRouter = Router();

const DEFAULT_INBOX = "hello@tsaitravelco.com";
const DEFAULT_FROM = "Tsai Travel Co <hello@tsaitravelco.com>";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  destination?: unknown;
  timing?: unknown;
  message?: unknown;
  packageName?: unknown;
  source?: unknown;
};

function textValue(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/contact", async (req, res) => {
  const body = (req.body ?? {}) as ContactPayload;
  const name = textValue(body.name, 120);
  const email = textValue(body.email, 254);
  const destination = textValue(body.destination, 120);
  const timing = textValue(body.timing, 120);
  const message = textValue(body.message, 4000);
  const packageName = textValue(body.packageName, 180);
  const source = textValue(body.source, 80) || "Website contact form";

  if (!name || !email || !message || !isValidEmail(email)) {
    res.status(400).json({ error: "Please check your details and try again." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    req.log.error("RESEND_API_KEY is not configured");
    res.status(503).json({ error: "Something went wrong. Please try again shortly." });
    return;
  }

  const inbox = process.env.CONTACT_INBOX || DEFAULT_INBOX;
  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const subject = packageName
    ? `New ${packageName} inquiry from ${name}`
    : `New travel inquiry from ${name}`;
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    destination ? `Destination: ${destination}` : "",
    timing ? `Timing: ${timing}` : "",
    packageName ? `Package: ${packageName}` : "",
    `Source: ${source}`,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlDetails = [
    ["Name", name],
    ["Email", email],
    destination ? ["Destination", destination] : null,
    timing ? ["Timing", timing] : null,
    packageName ? ["Package", packageName] : null,
    ["Source", source],
  ].filter((detail): detail is [string, string] => detail !== null);

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #092544;">
      <h2 style="color: #f26430;">${escapeHtml(subject)}</h2>
      <table style="border-collapse: collapse; margin: 20px 0;">
        ${htmlDetails
          .map(
            ([label, value]) =>
              `<tr><td style="padding: 6px 18px 6px 0; font-weight: bold;">${escapeHtml(label)}</td><td style="padding: 6px 0;">${escapeHtml(value)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3>Message</h3>
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [inbox],
        reply_to: email,
        subject,
        text: details,
        html,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      req.log.error({ status: response.status, errorBody }, "Resend rejected contact inquiry");
      res.status(502).json({ error: "Something went wrong. Please try again shortly." });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (error) {
    req.log.error({ err: error }, "Failed to send contact inquiry");
    res.status(502).json({ error: "Something went wrong. Please try again shortly." });
  }
});

export default router;