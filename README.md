# Assignment 2: Personal Portfolio Management System

**Name:** Aidana Tumenbay
**Group:** SE-2511

## Objective

A REST API for managing personal portfolio profiles using
Node.js, Express.js, and PostgreSQL with MVC architecture.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- Git

## Project Structure

- config/ - database connection
- controllers/ - request handling
- models/ - SQL queries and database operations
- routes/ - API endpoints
- middleware/ - input validation
- database/ - schema and seed files
- screenshots/ - testing results
- app.js - main application

## Installation and Setup

Install dependencies:

```bash
npm install
```

Create a PostgreSQL database named `portfolio_db`.

Execute the following SQL files in pgAdmin Query Tool:

1. database/schema.sql
2. database/seed.sql

Copy `.env.example` to `.env` and configure the
PostgreSQL connection using your own password.

Start the server:

```bash
node app.js
```

The server runs on http://localhost:3000.

## Database

The PostgreSQL database contains a `profiles` table
with the following fields:

- id - primary key
- name
- email
- professional_title
- bio
- created_at

Three initial profiles are inserted using seed.sql.

## API Endpoints

| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles/:id | Get one profile | 200, 404 |
| POST | /api/profiles | Create profile | 201, 400 |
| PUT | /api/profiles/:id | Update profile | 200, 400, 404 |
| DELETE | /api/profiles/:id | Delete profile | 200, 404 |

## Request Body

Example JSON for POST and PUT requests:

```json
{
  "name": "Dana",
  "email": "dana@example.com",
  "professional_title": "Software Engineer",
  "bio": "Develops web applications"
}
```

## Validation and Error Handling

The validation middleware checks required fields,
email format, and field length.

The API handles invalid requests and missing profiles
using appropriate HTTP status codes.

- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

## Database Security

Database credentials are stored in the `.env` file.
The `.env` file must not be committed to Git.

PostgreSQL uses SCRAM-SHA-256 password authentication.

## Testing Results

The API was tested using the browser and PowerShell.

| Test | Result |
|---|---|
| Database connection | Passed |
| GET all profiles | Passed |
| GET profile by ID | Passed |
| POST profile | Passed |
| PUT profile | Passed |
| DELETE profile | Passed |
| Invalid request (400) | Passed |
| Profile not found (404) | Passed |
| Final database check | Passed |

## Screenshots

### 1. Server Start
![Server](screenshots/1-server.png)

### 2. GET All Profiles
![GET All](screenshots/2-get-all.png)

### 3. GET Profile by ID
![GET One](screenshots/3-get-one.png)

### 4. Create Profile
![POST](screenshots/4-post.png)

### 5. Update Profile
![PUT](screenshots/5-put.png)

### 6. Delete Profile
![DELETE](screenshots/6-delete.png)

### 7. Validation Error (400)
![Validation](screenshots/7-400.png)

### 8. Profile Not Found (404)
![Not Found](screenshots/8-404.png)

### 9. Database Verification
![Database](screenshots/9-database.png)

### 10. Git Commit
![Git](screenshots/10-git-commit.png)

## Conclusion

The project implements a REST API connected to PostgreSQL.
All basic CRUD operations were successfully tested.
The application uses MVC architecture, input validation,
and environment variables for database configuration.

## AI Assistance

ChatGPT was used to assist with code development,
debugging, documentation, and testing instructions.
The application was executed and tested locally.