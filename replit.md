# Overview

This is a tournament management web application built for gaming competitions (specifically Free Fire themed). The application allows users to browse and participate in gaming tournaments, with features for user authentication, tournament creation, and participant management. The system supports both authenticated and guest users, with different functionality available based on authentication status.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom gaming-themed color scheme (fire red, gaming black/gray)
- **State Management**: TanStack Query for server state management and data fetching
- **Routing**: Wouter for client-side routing with conditional routes based on authentication
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Replit OIDC authentication with Passport.js strategy
- **Session Management**: Express sessions with PostgreSQL session store
- **API Structure**: RESTful API with centralized error handling middleware
- **Build Process**: esbuild for server bundling, separate from client build

## Database Design
- **Users Table**: Stores user profiles with gaming usernames, statistics, and rankings
- **Tournaments Table**: Contains tournament information including prize pools, participant limits, and status
- **Tournament Participants**: Junction table linking users to tournaments they've joined
- **Match Results**: Records tournament outcomes and earnings
- **Sessions Table**: Required for Replit authentication session persistence

## Authentication & Authorization
- **Provider**: Replit OIDC for seamless integration with Replit environment
- **Session Storage**: PostgreSQL-backed sessions with 7-day TTL
- **Route Protection**: Middleware-based authentication checking for protected endpoints
- **User Management**: Automatic user creation/update on authentication

## Data Layer
- **ORM**: Drizzle ORM chosen for type safety and PostgreSQL compatibility
- **Connection**: Neon serverless PostgreSQL with connection pooling
- **Migrations**: Drizzle Kit for schema migrations and database management
- **Validation**: Zod schemas shared between client and server for consistent validation

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Connection Library**: @neondatabase/serverless for optimized serverless connections

## Authentication Services
- **Replit OIDC**: Primary authentication provider integrated with Replit platform
- **Session Storage**: connect-pg-simple for PostgreSQL session management

## UI & Styling Libraries
- **Component Library**: Extensive shadcn/ui components built on Radix UI
- **Styling**: Tailwind CSS with PostCSS for processing
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for tournament date/time management

## Development Tools
- **Build Tools**: Vite for frontend, esbuild for backend bundling
- **Type Safety**: TypeScript throughout the stack
- **Development**: tsx for TypeScript execution in development
- **Replit Integration**: @replit/vite-plugin-cartographer and runtime error modal for development experience