# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Install dependencies
npm install

# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Generate static site
npm run generate
```

## Database Setup

MongoDB is required for authentication and data persistence. Start the local MongoDB instance:

```bash
cd db
docker-compose up -d
```

The MongoDB connection string is configured in `nuxt.config.ts` via `runtimeConfig.mongoDbConnectionString` (default: `mongodb://root:mongodb@localhost:27017/auth?authSource=admin`).

## Architecture Overview

### Authentication System

This application uses **better-auth** for authentication with MongoDB persistence:

- **Server-side auth setup**: `app/lib/auth.ts` - Configures betterAuth with MongoDB adapter using MongoClient
- **Client-side auth**: `app/lib/auth-client.ts` - Exports Vue-compatible auth methods (signIn, signOut, signUp, useSession, etc.)
- **Auth API endpoint**: `server/api/auth/[...all].ts` - Catch-all route handler for better-auth requests
- **Global middleware**: `app/middleware/auth.global.ts` - Protects `/dashboard` route by checking session
- **Server-side auth verification**: `server/utils/auth.ts` - `verifyAuth()` function for protecting API endpoints

### Database Architecture

Two MongoDB clients are used for different purposes:

1. **MongoClient** (from `mongodb` package): Used by better-auth for authentication tables
   - Configured in `app/lib/auth.ts` via `getMongoClient()`
   - Handles user sessions, accounts, and auth-related data

2. **Mongoose**: Used for application data models
   - Connection singleton in `server/lib/mongoose.ts` via `getDbConnection()`
   - Define schemas in `server/schemas/` (e.g., `post.ts`)
   - Use in API routes by calling `await getDbConnection()` before querying models

### Project Structure

```
app/
  components/ui/    - shadcn-nuxt UI components (Button, Card, Input, Chart, etc.)
  lib/              - Shared utilities and auth configuration
  middleware/       - Global auth middleware
  pages/            - Route pages (index, sign-in, sign-up, dashboard, etc.)
  plugins/          - Nuxt plugins (e.g., ssr-width.ts)
  assets/css/       - Global styles

server/
  api/              - API endpoints
  lib/              - Server-side utilities (mongoose connection)
  schemas/          - Mongoose models
  utils/            - Server utilities (auth verification)

db/
  docker-compose.yml - MongoDB container configuration
```

### UI Components

This project uses **shadcn-nuxt** with components in `app/components/ui/`. Components are configured with:
- No prefix for imports
- Custom component directory: `./app/components/ui`
- Based on Reka UI and styled with Tailwind CSS

### Protected API Routes

To protect server API routes, use the `verifyAuth` utility:

```typescript
import { verifyAuth } from "../utils/auth";

export default defineEventHandler(async (event) => {
  const session = await verifyAuth(event);
  if (!session) {
    return { statusCode: 401, body: { message: "Unauthorized" } };
  }
  // Handle authenticated request
});
```

### Key Configuration

- **nuxt.config.ts**: Modules include @nuxtjs/tailwindcss and shadcn-nuxt
- **MongoDB connection**: Set via `runtimeConfig.mongoDbConnectionString`
- **Path aliases**: `@/` maps to project root (standard Nuxt convention)
