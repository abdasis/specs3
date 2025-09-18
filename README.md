# Laziz Finance

A modern monorepo with AdonisJS API and Next.js frontend built with Turborepo.

## Project Structure

```
lazizfinance/
├── apps/
│   ├── api/          # AdonisJS v6 API server
│   └── web/          # Next.js frontend with App Router
├── packages/
│   └── shared/       # Shared types and utilities
├── package.json      # Root monorepo configuration
└── turbo.json       # Turborepo pipeline configuration
```

## Tech Stack

### Backend (AdonisJS)

- **AdonisJS v6** with TypeScript
- **Access Tokens Guard** for authentication
- **PostgreSQL** with Lucid ORM
- **CORS** enabled for frontend communication

### Frontend (Next.js)

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling
- **shadcn/ui** components (Button, Table)
- **@tanstack/react-query** for data fetching
- **@tanstack/react-table** for advanced table features
- **Zustand** for state management
- **Zod** for schema validation

### Development Tools

- **Turborepo** for monorepo management
- **ESLint** and **Prettier** for code quality
- Hot reload and HMR support

## Quick Start

### Prerequisites

- Node.js 18+
- npm 10+
- PostgreSQL (for API database)

### Installation

1. **Clone and install dependencies:**

   ```bash
   git clone <repository-url>
   cd lazizfinance
   npm install
   ```

2. **Set up the API database:**

   ```bash
   # Create PostgreSQL database
   createdb app
   
   # Run migrations (from apps/api directory)
   cd apps/api
   node ace migration:run
   ```

3. **Environment Configuration:**

   The API already has a `.env` file configured. For production, update:

   ```bash
   # apps/api/.env
   DB_HOST=your_database_host
   DB_PORT=5432
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_DATABASE=your_database
   ```

### Development

**Start all services with Turborepo:**

```bash
npm run dev
```

This will start:

- **API Server**: <http://localhost:3333>
- **Web Frontend**: <http://localhost:3000>

**Or start services individually:**

```bash
# Start API only
cd apps/api && npm run dev

# Start Web only  
cd apps/web && npm run dev
```

### API Endpoints

- `GET /` - Health check
- `GET /users` - Get list of users

### Frontend Features

- **Users Table**: Displays users from the API
- **Responsive Design**: Built with Tailwind CSS
- **Real-time Updates**: React Query for data fetching
- **Error Handling**: Retry functionality and loading states
- **Type Safety**: Shared types between frontend and backend

## Available Scripts

### Root Level

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps for production
- `npm run lint` - Lint all apps

### API (apps/api)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm test` - Run tests

### Web (apps/web)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Lint code

## Package Dependencies

### Shared Package

- Exports common TypeScript interfaces
- Used by both API and Web applications
- Located in `packages/shared/`

### Key Dependencies

**API:**

- `@adonisjs/core` - Core framework
- `@adonisjs/auth` - Authentication
- `@adonisjs/lucid` - Database ORM
- `@adonisjs/cors` - CORS handling

**Web:**

- `next` - React framework
- `@tanstack/react-query` - Data fetching
- `@tanstack/react-table` - Table component
- `zustand` - State management
- `zod` - Schema validation

## Development Workflow

1. **Add new shared types** in `packages/shared/types.ts`
2. **API development** in `apps/api/` following AdonisJS patterns
3. **Frontend development** in `apps/web/` using Next.js App Router
4. **Use Turborepo** to run commands across packages efficiently

## Production Deployment

### Build

```bash
npm run build
```

### API Deployment

```bash
cd apps/api
npm run build
cd build
npm ci --omit=dev
node bin/server.js
```

### Web Deployment

```bash
cd apps/web
npm run build
npm start
```

## Contributing

1. Make changes in the appropriate app directory
2. Ensure types are updated in `packages/shared/` if needed
3. Test using `npm run dev` from the root
4. Build and verify with `npm run build`

---

Built with ❤️ using modern web technologies.
