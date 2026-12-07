# Backend for Stern Omolo Portfolio

This lightweight Express/Prisma server stores contact form submissions and a link to a CV file.

## Setup

```bash
cd server
npm install
npx prisma migrate dev --name init
```

The command above creates a `dev.db` SQLite database and generates the client.

## Development

```bash
npm run dev
```

The server will listen on `http://localhost:4000` by default.

## API

- `POST /api/contact` – create a new contact message (body: `{name, email, message}`)
- `GET  /api/contact` – list messages
- `POST /api/cv` – save a new CV URL `{fileUrl}`
- `GET  /api/cv` – retrieve latest CV entry

You can then update the front end to call these endpoints.
