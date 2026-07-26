/**
 * Loads and validates environment variables required to send a SendGrid template email.
 */
import "dotenv/config";

/** Required configuration for both SDK and REST transports. */
export interface AppConfig {
  sendgridApiKey: string;
  sendgridTemplateId: string;
  fromEmail: string;
  toEmail: string;
}

/**
 * Reads a required env var or throws with a clear message.
 */
function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Builds the validated app configuration from process.env.
 */
export function loadConfig(): AppConfig {
  return {
    sendgridApiKey: requireEnv("SENDGRID_API_KEY"),
    sendgridTemplateId: requireEnv("SENDGRID_TEMPLATE_ID"),
    fromEmail: requireEnv("FROM_EMAIL"),
    toEmail: requireEnv("TO_EMAIL"),
  };
}
