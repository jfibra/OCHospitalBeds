import nodemailer from "nodemailer"

// SMTP settings are read from the environment:
//   SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD, SMTP_SECURE,
//   MAIL_FROM, MAIL_FROM_NAME
// Server-only: nodemailer needs Node's net/tls modules.

const REQUIRED_ENV = ["SMTP_HOST", "SMTP_USERNAME", "SMTP_PASSWORD", "MAIL_FROM"] as const

const DEFAULT_FROM_NAME = "OCHospitalBeds Contact Form"

/** Names of required mail env vars that are unset or empty. */
export function getMissingMailEnv(): string[] {
  return REQUIRED_ENV.filter((name) => !process.env[name]?.trim())
}

/** Call only after getMissingMailEnv() returns an empty list. */
export function createMailer() {
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase()
  const portEnv = Number(process.env.SMTP_PORT)
  const port =
    Number.isInteger(portEnv) && portEnv > 0 ? portEnv : secureEnv === "true" ? 465 : 587
  // Implicit TLS (usually port 465) when SMTP_SECURE=true; otherwise the
  // connection is upgraded with STARTTLS if the server offers it.
  const secure = secureEnv ? secureEnv === "true" || secureEnv === "1" : port === 465

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure,
    auth: {
      user: process.env.SMTP_USERNAME!.trim(),
      pass: process.env.SMTP_PASSWORD!,
    },
    // Fail fast instead of hanging until the serverless function times out.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  const from = {
    name: process.env.MAIL_FROM_NAME?.trim() || DEFAULT_FROM_NAME,
    address: process.env.MAIL_FROM!.trim(),
  }

  return { transport, from }
}
