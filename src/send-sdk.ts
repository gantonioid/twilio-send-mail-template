/**
 * Sends a SendGrid dynamic-template email using the official @sendgrid/mail SDK.
 */
import sgMail from "@sendgrid/mail";
import { buildEmailData } from "./email-data.js";

async function sendWithSdk(): Promise<void> {
  const data = buildEmailData();

  sgMail.setApiKey(data.apiKey);

  // Map shared data to the SDK's camelCase MailDataRequired shape.
  const [response] = await sgMail.send({
    to: data.toEmail,
    from: data.fromEmail,
    templateId: data.templateId,
    dynamicTemplateData: {
      photo: data.cardPhoto,
    },
    attachments: data.attachments,
  });

  console.log(`Email sent via SDK. Status: ${response.statusCode}`);
}

sendWithSdk().catch((error: unknown) => {
  console.error("Failed to send email via SDK:", error);
  process.exitCode = 1;
});
