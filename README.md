# Virtual Latinos Assessment - Job Management System

A full-stack web application for managing job posts and tracking applicants, built as part of the Virtual Latinos technical assessment.

## Project Overview

This project demonstrates a complete job management system with the following capabilities:

- **Job Post Management**: Create, read, update, and delete job postings
- **Applicant Tracking**: Manage job applications with status tracking
- **User Authentication**: Secure login system
- **Admin Dashboard**: Comprehensive interface for managing jobs and applicants
- **API Integration**: RESTful API with proper authentication and validation

## Architecture

The application follows a modern full-stack architecture:

### Backend (Laravel)
- **Framework**: Laravel 12 with PHP 8.2+
- **Database**: PostgreSQL
- **Authentication**: Laravel Sanctum (token-based)
- **API**: RESTful endpoints with proper validation
- **Features**: Job posts, applicants, user management, filtering, pagination

### Frontend (Next.js)
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Radix UI components
- **Authentication**: Better Auth integration
- **Features**: Admin dashboard, responsive design, real-time updates

## Key Features

### Job Management
- Create and manage job postings with titles, descriptions, and departments
- Filter jobs by department and active status
- Search functionality across job titles
- Pagination for large datasets

### Applicant Tracking
- Track job applications with detailed applicant information
- Status management (pending, reviewed, accepted, rejected)
- Search applicants by name and email
- Application history and relationship tracking

### User Management
- Admin and regular user roles
- Secure authentication with token-based sessions
- Protected routes and API endpoints

### User Interface
- Modern, responsive design
- Intuitive admin dashboard
- Real-time form validation
- Smooth animations and transitions
- Mobile-friendly interface

## Getting Started

### Prerequisites
- **Backend**: PHP 8.2+, PostgreSQL, Composer
- **Frontend**: Node.js 22+, npm/yarn/pnpm

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd virtual-latinos
   ```

2. **Setup Backend**
   ```bash
   cd backend
   composer install
   cp .env.example .env
   # Configure database settings in .env
   php artisan key:generate
   php artisan migrate
   php artisan db:seed
   php artisan serve
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   cp env.example .env.local
   # Configure API URL in .env.local
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api

### Default Credentials
- **Admin User**: `jonathan.alvarado@virtuallatinos.com` / `password`

## API Documentation

### Authentication Endpoints
- `POST /api/login` - User login
- `GET /api/me` - Get current user
- `POST /api/logout` - User logout

### Job Posts Endpoints
- `GET /api/job-posts` - List job posts (with filtering)
- `POST /api/job-posts` - Create job post
- `GET /api/job-posts/{id}` - Get specific job post
- `PUT /api/job-posts/{id}` - Update job post
- `DELETE /api/job-posts/{id}` - Delete job post
- `GET /api/job-posts/{id}/applicants` - Get job applicants

### Query Parameters
- `department` - Filter by department
- `is_active` - Filter by active status
- `search` - Search in titles/names
- `per_page` - Results per page (max 100)

## Future Enhancements

Potential improvements for production use:

- **Email notifications** for application status changes
- **File upload** for resumes and cover letters
- **Advanced search** with full-text search capabilities
- **Reporting dashboard** with analytics and metrics
- **Bulk operations** for managing multiple applications
- **Audit logging** for tracking changes
- **API rate limiting** and caching
- **Docker containerization** for easy deployment

## Author

**Jonathan Alvarado**
Virtual Latinos Technical Assessment
Email: jonathanalvarado1407@gmail.com

