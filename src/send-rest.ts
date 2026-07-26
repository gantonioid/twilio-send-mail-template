/**
 * Sends a SendGrid dynamic-template email using Node's native fetch (REST).
 */
import { buildEmailData } from "./email-data.js";

const SENDGRID_MAIL_SEND_URL = "https://api.sendgrid.com/v3/mail/send";

async function sendWithRest(): Promise<void> {
  const data = buildEmailData();

  // Wire-format JSON matching the SendGrid v3 Mail Send API.
  const body = {
    personalizations: [
      {
        to: [{ email: data.toEmail }],
        dynamic_template_data: {
          photo: data.cardPhoto,
        },
      },
    ],
    from: { email: data.fromEmail },
    template_id: data.templateId,
    attachments: data.attachments,
  };

  const response = await fetch(SENDGRID_MAIL_SEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${data.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  // SendGrid returns 202 Accepted on success; surface status + body on failure.
  if (response.status !== 202) {
    const errorBody = await response.text();
    throw new Error(
      `SendGrid REST request failed with status ${response.status}: ${errorBody}`,
    );
  }

  console.log(`Email sent via REST (native fetch). Status: ${response.status}`);
}

sendWithRest().catch((error: unknown) => {
  console.error("Failed to send email via REST:", error);
  process.exitCode = 1;
});
