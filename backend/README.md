# Virtual Latinos Backend

A Laravel-based REST API for managing job posts and applicant tracking system.

## Requirements

Before setting up the project, ensure you have the following installed on your system:

### System Requirements
- **PHP 8.2+** with the following extensions:
  - BCMath PHP Extension
  - Ctype PHP Extension
  - cURL PHP Extension
  - DOM PHP Extension
  - Fileinfo PHP Extension
  - JSON PHP Extension
  - Mbstring PHP Extension
  - OpenSSL PHP Extension
  - PCRE PHP Extension
  - PDO PHP Extension
  - Tokenizer PHP Extension
  - XML PHP Extension
- **PostgreSQL** (running and accessible)
- **Composer** (PHP dependency manager)

Please refer to the official documentation for each tool to learn how to install them on your system.

## Project Setup

### 1. Install Dependencies

Navigate to the backend directory and install PHP dependencies:

```bash
cd backend
composer install
```

### 2. Environment Configuration

Create a `.env` file by copying the example configuration:

```bash
cp .env.example .env
```

Edit the `.env` file and configure the following database settings:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=virtual_latinos
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

Replace the database credentials with your PostgreSQL configuration.

### 3. Generate Application Key

Generate a unique application key:

```bash
php artisan key:generate
```

### 4. Run Database Migrations

Create the database tables:

```bash
php artisan migrate
```

### 5. Seed the Database

Populate the database with initial data:

```bash
php artisan db:seed
```

This will create:
- Admin user: `jonathan.alvarado@virtuallatinos.com` (password: `password`)
- Regular user: `susan.ospina@virtuallatinos.com` (password: `password`)
- Sample job posts and applicants

## Running the Project

### Development Server

Start the Laravel development server:

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

### API Endpoints

The following endpoints are available:

#### Authentication
- `POST /api/login` - User login
- `GET /api/me` - Get current user (requires authentication)
- `POST /api/logout` - User logout (requires authentication)

#### Job Posts
- `GET /api/job-posts` - List job posts (with filtering and pagination)
- `POST /api/job-posts` - Create new job post
- `GET /api/job-posts/{id}` - Get specific job post
- `PUT /api/job-posts/{id}` - Update job post
- `DELETE /api/job-posts/{id}` - Delete job post
- `GET /api/job-posts/{id}/applicants` - Get applicants for a job post

#### Query Parameters for Job Posts
- `department` - Filter by department
- `is_active` - Filter by active status (true/false)
- `search` - Search in job titles
- `per_page` - Number of results per page (max 100)

#### Query Parameters for Applicants
- `status` - Filter by application status
- `search` - Search in applicant names and email
- `per_page` - Number of results per page (max 100)

## Database Schema

The application uses the following main entities:

- **Users** - System users (admin and regular users)
- **Job Posts** - Job postings with title, description, department, and active status
- **Applicants** - Job applicants with personal information and application status
- **Job Post Applicants** - Many-to-many relationship between job posts and applicants

## Authentication

The API uses Laravel Sanctum for token-based authentication. Include the token in the Authorization header:

```
Authorization: Bearer {your_token}
```

## Development

### Code Style

The project uses Laravel Pint for code formatting:

```bash
./vendor/bin/pint
```

### Testing

Run the test suite:

```bash
php artisan test
```

### Queue Processing

For background job processing (if implemented):

```bash
php artisan queue:work
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**: Ensure PostgreSQL is running and the credentials in `.env` are correct
2. **Permission Denied**: Make sure the storage and bootstrap/cache directories are writable
3. **Composer Issues**: Run `composer install --no-dev` for production environments

### Logs

Check application logs in `storage/logs/laravel.log` for debugging information.
