/**
 * Shared, transport-neutral email payload built from env config and input files.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, type AppConfig } from "./config.js";
import { toBase64, toDataUri } from "./encode.js";

/** PDF attachment shape shared by SDK and REST SendGrid payloads. */
export interface PdfAttachment {
  content: string;
  filename: string;
  type: "application/pdf";
  disposition: "attachment";
}

/** Neutral email data consumed by both send transports. */
export interface EmailData {
  apiKey: string;
  templateId: string;
  fromEmail: string;
  toEmail: string;
  clientName: string;
  /** Data URI for the card image used in the template as {{cardPhoto}}. */
  cardPhoto: string;
  attachments: PdfAttachment[];
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

/** Demo asset paths relative to the project root. */
const CARD_IMAGE_PATH = path.join(projectRoot, "input", "card.jpg");
const PDF_ATTACHMENT_PATH = path.join(projectRoot, "input", "document.pdf");

/** Demo personalization value for {{clientName}} in the SendGrid template. */
const DEMO_CLIENT_NAME = "Jane Doe";

/**
 * Builds the shared email payload from config and sample input files.
 */
export function buildEmailData(config: AppConfig = loadConfig()): EmailData {
  const cardPhoto = toDataUri(CARD_IMAGE_PATH, "image/jpeg");
  const pdfContent = toBase64(PDF_ATTACHMENT_PATH);

  return {
    apiKey: config.sendgridApiKey,
    templateId: config.sendgridTemplateId,
    fromEmail: config.fromEmail,
    toEmail: config.toEmail,
    clientName: DEMO_CLIENT_NAME,
    cardPhoto,
    attachments: [
      {
        content: pdfContent,
        filename: "document.pdf",
        type: "application/pdf",
        disposition: "attachment",
      },
    ],
  };
}
