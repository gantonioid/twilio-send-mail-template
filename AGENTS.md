# AGENTS.md — twilio-send-mail-template

Guidance for coding agents working in this repository. Prefer this file for **hard rules**; see [README.md](./README.md) for human-oriented setup.

## Project purpose

Small **TypeScript** demo that sends a **Twilio SendGrid** dynamic-template email with:

- Embedded card image as a **data URI** in dynamic template data (`photo`)
- **PDF attachment** (base64) from `input/`

Two equivalent transports must stay in sync:

| Script | Entry | Transport |
| --- | --- | --- |
| `npm run send:sdk` | `src/send-sdk.ts` | `@sendgrid/mail` |
| `npm run send:rest` | `src/send-rest.ts` | Native `fetch` → `POST https://api.sendgrid.com/v3/mail/send` |

## Layout

| Path | Role |
| --- | --- |
| `src/config.ts` | Load/validate env (`SENDGRID_API_KEY`, `SENDGRID_TEMPLATE_ID`, `FROM_EMAIL`, `TO_EMAIL`) |
| `src/encode.ts` | File → base64 / data-URI helpers |
| `src/email-data.ts` | Shared payload: template id, addresses, `photo` data URI, PDF attachment |
| `src/send-sdk.ts` | SDK transport only |
| `src/send-rest.ts` | REST transport only |
| `input/card.jpg` | Demo image → `photo` |
| `input/document.pdf` | Demo PDF attachment |
| `.env.example` | Documented env keys (never commit real secrets) |

## Hard constraints

1. **Keep SDK and REST payloads equivalent.** Same `photo` value, same attachment shape, same template id / from / to. If you change one transport, update the other.
2. **Template variable key is `photo`.** Do not rename to `cardPhoto` (or similar) without updating the SendGrid template and both transports. Handlebars in the template: `{{photo}}`.
3. **`photo` must be a full data URI** (`data:image/jpeg;base64,...`), not raw base64. Put encoding in `encode.ts` / `email-data.ts`, not duplicated in each sender.
4. **Shared logic stays in `config.ts` / `encode.ts` / `email-data.ts`.** Sender files should only map shared data to SDK vs wire JSON.
5. **Never commit `.env`**, API keys, or real credentials. Update `.env.example` when env keys change.
6. **Node 18+** is required (native `fetch` for REST). Do not add an HTTP client just for REST.
7. Prefer **small files** and comments that stay accurate when behavior changes. Follow DRY: one place builds attachments and the card data URI.

## Patterns to follow

- Fail fast on missing env in `loadConfig()`.
- REST success = HTTP **202**; non-202 should throw with status + response body.
- PDF attachment shape:

```json
{
  "content": "<base64>",
  "filename": "document.pdf",
  "type": "application/pdf",
  "disposition": "attachment"
}
```

- ESM (`"type": "module"`): use `.js` extensions in relative imports under `src/`.

## Commands

```bash
npm install
cp .env.example .env   # then fill real values locally
npm run send:sdk
npm run send:rest
npm run build          # tsc → dist/
npx tsc --noEmit       # typecheck without emit
```

## What not to do

- Do not introduce an Express/HTTP server unless explicitly requested.
- Do not switch to the Twilio SMS/Voice `twilio` package for this mail flow; email uses SendGrid Mail Send.
- Do not push to git unless the user asks; never force-push.

## Pointers

- [README.md](./README.md) — setup, env table, template notes
- [SendGrid Mail Send](https://www.twilio.com/docs/sendgrid/api-reference/mail-send/mail-send) — wire format for REST
