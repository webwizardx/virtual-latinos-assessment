# Virtual Latinos Frontend

A modern Next.js-based web application for job management and applicant tracking system.

## Requirements

Before setting up the project, ensure you have the following installed on your system:

### System Requirements
- **Node.js 22+** (LTS version recommended)
- **npm**, **yarn**, or **pnpm** (package manager)

Please refer to the official documentation for each tool to learn how to install them on your system.

## Project Setup

### 1. Install Dependencies

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Or if you prefer using other package managers:

```bash
# Using yarn
yarn install

# Using pnpm
pnpm install
```

### 2. Environment Configuration

Create a `.env.local` file by copying the example configuration:

```bash
cp env.example .env.local
```

Edit the `.env.local` file and configure the following settings:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000/api
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000
```

**Important Notes:**
- Ensure the `NEXT_PUBLIC_API_URL` points to your running Laravel backend
- Generate a secure random string for `BETTER_AUTH_SECRET`
- The `BETTER_AUTH_URL` should match your frontend URL

## Running the Project

### Development Server

Start the Next.js development server:

```bash
npm run dev
```

Or using other package managers:

```bash
# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

The application will be available at `http://localhost:3000`

### Production Build

To build the application for production:

```bash
npm run build
npm start
```

## Application Features

### Authentication
- Secure login system with email and password
- Token-based authentication using Better Auth
- Protected admin routes with authentication guards

### Admin Dashboard
- **Job Management**: Create, view, edit, and delete job posts
- **Applicant Tracking**: View and manage job applicants
- **Department Filtering**: Filter jobs by department
- **Search Functionality**: Search through jobs and applicants
- **Status Management**: Track application statuses (pending, reviewed, accepted, rejected)

### User Interface
- Modern, responsive design using Tailwind CSS
- Component library built with Radix UI primitives
- Smooth animations with Framer Motion
- Mobile-friendly interface

## Technology Stack

### Core Framework
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Authentication & State Management
- **Better Auth** - Authentication library

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## Project Structure

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Backend Integration

This frontend application connects to a Laravel backend API. Ensure the backend is running on the URL specified in your environment variables.

### Default Backend Endpoints
- Authentication: `POST /api/login`, `GET /api/me`, `POST /api/logout`
- Job Posts: `GET /api/job-posts`, `POST /api/job-posts`, etc.
- Applicants: `GET /api/job-posts/{id}/applicants`

## Development

### Code Style
The project uses ESLint and Prettier for code formatting. Run the linter to check for issues:

```bash
npm run lint
```

### Type Checking
TypeScript is configured for strict type checking. Ensure all types are properly defined.

### Component Development
- Use TypeScript for all components
- Follow the established component patterns
- Use Tailwind CSS for styling
- Implement proper error handling and loading states

## Troubleshooting

### Common Issues

1. **Environment Variables**: Ensure all required environment variables are set in `.env.local`
2. **Backend Connection**: Verify the backend API is running and accessible
3. **Port Conflicts**: If port 3000 is in use, Next.js will automatically use the next available port
4. **Dependencies**: Clear node_modules and reinstall if you encounter dependency issues
