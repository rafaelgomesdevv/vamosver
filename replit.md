# Overview

This is a full-stack web application built with React, TypeScript, and Express.js. The project uses a modern development setup with Vite for the frontend build process, Drizzle ORM for database operations, and shadcn/ui components for the user interface. The application follows a monorepo structure with shared schemas and types between the client and server.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and dark mode support
- **Routing**: Wouter for client-side routing (lightweight React router)
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **API Pattern**: RESTful API with `/api` prefix for all endpoints
- **Development Server**: Custom Vite integration with HMR support
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

## Data Storage
- **Database**: PostgreSQL (configured via Drizzle)
- **ORM**: Drizzle ORM with schema-first approach
- **Migrations**: Drizzle Kit for database migrations in `./migrations` directory
- **Schema Location**: Shared schema definitions in `./shared/schema.ts`
- **Connection**: Neon Database serverless driver (@neondatabase/serverless)

## Development Setup
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Build Process**: Vite for frontend, esbuild for backend bundling
- **Development**: Hot module replacement with Vite dev server
- **Type Safety**: Shared TypeScript types between client and server
- **Path Aliases**: Configured for clean imports (`@/`, `@shared/`, etc.)

## External Dependencies

- **Database**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Development Tools**: 
  - Replit-specific plugins for development environment
  - PostCSS with Autoprefixer for CSS processing
  - Font Awesome for additional icons

The application is designed to be deployed on Replit with development-specific tooling and configurations for the Replit environment.