# Blackboard Café

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

## Overview

A full-stack restaurant website and management platform
designed to support digital hospitality experiences,
customer reservations and administrative operations.

## Key Features

- Restaurant website
- Customer reservation management
- Contact inquiry management
- Newsletter subscriptions
- Restaurant settings
- Administrative dashboard
- Admin authentication

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack framework |
| React 19 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS 4 | Styling |
| Prisma | Database access |
| PostgreSQL / Supabase | Database |
| NextAuth | Authentication |
| Zod | Input validation |

## Local Development

```bash
git clone https://github.com/123-xy/blackboard-website.git
cd blackboard-website
npm install
```

Create a local .env.local file using the supplied
.env.local.example as a reference.

Configure your own development database and authentication
settings. Never commit credentials or production secrets.

Follow NEW-SUPABASE-SETUP.md for database setup.

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Commands

| Command | Purpose |
|---|---|
| npm run dev | Development server |
| npm run build | Production build |
| npm run start | Production server |
| npm run lint | Code quality checks |

## Project Structure

- src/ — Application source
- public/ — Static assets
- prisma/ — Database schema and setup
- scripts/ — Administrative setup utilities

## Database Documentation

See [Supabase Setup](NEW-SUPABASE-SETUP.md).

## Deployment

The project includes documentation for Vercel deployment
and PostgreSQL database configuration.

## Author

[Developer GitHub](https://github.com/123-xy)
