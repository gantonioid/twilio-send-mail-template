# Twilio SendGrid template email

TypeScript demo that sends a **SendGrid dynamic-template** email with:

- **Client name** personalization (`{{clientName}}`, demo value in code)
- **Card photo** as a base64 data URI for an HTML image (`{{cardPhoto}}` → `<img src="{{cardPhoto}}" width="100%"/>`)
- **PDF attachment** encoded as base64

Two equivalent transports are included:

| Command | Transport |
| --- | --- |
| `npm run send:sdk` | Official `@sendgrid/mail` SDK |
| `npm run send:rest` | Native `fetch` against `POST https://api.sendgrid.com/v3/mail/send` |

Use the SDK when you want the maintained client helpers; use REST when you prefer zero SDK dependency beyond `dotenv` (or want to inspect the raw wire payload).

## Prerequisites

- **Node.js 18+** (native `fetch`)
- A [SendGrid](https://sendgrid.com/) account with:
  - An API key with **Mail Send** permission
  - A **verified sender** (or authenticated domain)
  - A **dynamic template** whose HTML uses:
    - `{{clientName}}`
    - `{{cardPhoto}}` as a full data URI, e.g.  
      `<img src="{{cardPhoto}}" width="100%"/>`

## Project layout

```
├── input/
│   ├── card.jpg          # sample card image (replace with your own)
│   └── document.pdf      # sample PDF attachment (replace with your own)
├── src/
│   ├── config.ts         # env loading / validation
│   ├── encode.ts         # file → base64 / data-URI helpers
│   ├── email-data.ts     # shared template data + attachment
│   ├── send-sdk.ts       # @sendgrid/mail transport
│   └── send-rest.ts      # native fetch transport
├── .env.example
├── package.json
└── tsconfig.json
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your env file from the example:

```bash
cp .env.example .env
```

3. Fill in `.env`:

```env
SENDGRID_API_KEY=SG.xxx
SENDGRID_TEMPLATE_ID=d-xxx
FROM_EMAIL=verified@yourdomain.com
TO_EMAIL=recipient@example.com
```

| Variable | Purpose |
| --- | --- |
| `SENDGRID_API_KEY` | SendGrid API key |
| `SENDGRID_TEMPLATE_ID` | Dynamic template ID (`d-...`) |
| `FROM_EMAIL` | Verified sender address |
| `TO_EMAIL` | Recipient address |

`{{clientName}}` is hardcoded as a demo value (`Jane Doe`) in `src/email-data.ts`.

4. Optionally replace the demo files under `input/`:

- `input/card.jpg` — encoded as `data:image/jpeg;base64,...` for `cardPhoto`
- `input/document.pdf` — attached as `document.pdf` (`application/pdf`)

## Run

Send with the SDK:

```bash
npm run send:sdk
```

Send with native REST (`fetch`):

```bash
npm run send:rest
```

Both commands build the same payload from env + `input/` files. A successful REST call expects HTTP **202 Accepted**.

### Build (optional)

```bash
npm run build
```

Compiles TypeScript to `dist/`.

## Template notes

- `cardPhoto` **must** include the data-URI prefix (`data:image/jpeg;base64,...`), not raw base64 alone, so the template `<img>` tag can render it.
- Large images inflate the JSON body; keep demo assets small. SendGrid limits total message size (including attachments) to under ~30MB.
- Attachment shape matches the Mail Send API:

```json
{
  "content": "<base64-pdf>",
  "filename": "document.pdf",
  "type": "application/pdf",
  "disposition": "attachment"
}
```
