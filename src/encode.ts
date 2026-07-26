/**
 * File encoding helpers for SendGrid personalizations and attachments.
 */
import { readFileSync } from "node:fs";

/**
 * Reads a file and returns its raw base64 content (no data-URI prefix).
 * Used for PDF attachments in the SendGrid Mail Send API.
 */
export function toBase64(filePath: string): string {
  return readFileSync(filePath).toString("base64");
}

/**
 * Reads a file and returns a data URI suitable for an HTML <img src="...">.
 * Example: data:image/jpeg;base64,/9j/4AAQ...
 */
export function toDataUri(filePath: string, mimeType: string): string {
  const base64 = toBase64(filePath);
  return `data:${mimeType};base64,${base64}`;
}
