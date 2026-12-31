
# Assignment 3: Personal Portfolio Management System

**Name:** Aidana Tumenbay  
**Group:** SE-2511

## Objective

The objective of this assignment is to extend Assignment 2
by replacing in-memory data storage with PostgreSQL.

The application provides a REST API for managing personal
portfolio profiles using Node.js, Express.js, PostgreSQL,
and MVC architecture.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- Postman
- Git and GitHub

## Project Structure

- config/ - PostgreSQL database connection
- controllers/ - request handling
- models/ - SQL queries and database operations
- routes/ - API endpoints
- middleware/ - input validation
- database/ - schema and seed files
- screenshots/ - testing evidence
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

Alternatively, using psql:

```bash
psql -U postgres -d portfolio_db -f database/schema.sql
psql -U postgres -d portfolio_db -f database/seed.sql
```

Copy `.env.example` to `.env` and configure the database
connection:

```env
PGHOST=localhost
PGPORT=5432
PGDATABASE=portfolio_db
PGUSER=postgres
PGPASSWORD=your_password
```

Start the server:

```bash
node app.js
```

The server runs on http://localhost:3000.

## Database Schema

The PostgreSQL database contains a `profiles` table.

| Field | Data type | Constraint |
|---|---|---|
| id | SERIAL | Primary key |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | UNIQUE, NOT NULL |
| professional_title | VARCHAR(100) | NOT NULL |
| bio | TEXT | Optional |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

Three initial profiles are inserted using `seed.sql`.

| Name | Professional title |
|---|---|
| Amina | Backend Developer |
| Arman | Frontend Developer |
| Aliya | Data Analyst |

## API Endpoints

| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles?title=developer | Filter profiles by title | 200 |
| GET | /api/profiles/:id | Get one profile | 200, 400, 404 |
| POST | /api/profiles | Create profile | 201, 400, 409 |
| PUT | /api/profiles/:id | Update profile | 200, 400, 404, 409 |
| DELETE | /api/profiles/:id | Delete profile | 204, 400, 404 |

## Request Body

Example POST request:

```json
{
  "name": "Dana",
  "email": "dana@example.com",
  "professional_title": "Designer"
}
```

Example PUT request:

```json
{
  "name": "Dana",
  "email": "dana@example.com",
  "professional_title": "Data Engineer"
}
```

The `bio` field is optional. The database generates
the ID and creation timestamp.

## Database Operations

The application uses PostgreSQL for CRUD operations:

- SELECT - retrieve profiles
- INSERT - create profiles
- UPDATE - modify profiles
- DELETE - remove profiles

The model layer uses asynchronous database operations
and parameterized SQL queries.

The title filter supports case-insensitive matching.
If no profiles match the filter, an empty array is returned.

## Validation and Error Handling

The API validates required fields, email format,
and profile IDs.

| Status code | Description |
|---|---|
| 200 | Successful request |
| 201 | Profile created |
| 204 | Profile deleted with an empty response body |
| 400 | Invalid input or profile ID |
| 404 | Profile or route not found |
| 409 | Duplicate email |
| 500 | Internal server error |

## Database Security

Database credentials are stored in the `.env` file.

The `.env` file and `node_modules` directory are excluded
from Git using `.gitignore`.

The `.env.example` file provides configuration placeholders
without exposing the actual database password.

Parameterized SQL queries help prevent SQL injection.

## Testing Results

The API was tested using Postman and pgAdmin.

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Database connection | Connected to portfolio_db | Connected | Passed |
| GET all profiles | 200, three profiles | 200, three profiles | Passed |
| Filter by developer | 200, two profiles | 200, two profiles | Passed |
| Filter with no matches | 200, empty array | 200, [] | Passed |
| Create Dana | 201 Created | 201, ID 5 | Passed |
| GET profile by ID | 200 OK | 200, ID 5 | Passed |
| Database verification | Dana exists in PostgreSQL | Dana found | Passed |
| Update profile | 200, Data Engineer | 200, Data Engineer | Passed |
| Verify database update | Updated title | Data Engineer | Passed |
| Duplicate email | 409 Conflict | 409 Conflict | Passed |
| Missing name | 400 Bad Request | 400 Bad Request | Passed |
| Invalid ID | 400 Bad Request | 400 Bad Request | Passed |
| Delete profile | 204, empty body | 204, empty body | Passed |
| GET deleted profile | 404 Not Found | 404 Not Found | Passed |
| Final GET all | Three original profiles | Three profiles | Passed |
| Invalid email | 400 Bad Request | 400 Bad Request | Passed |
| Unknown route | 404 Not Found | 404 Not Found | Passed |

## Screenshots

### 1. Server and Database Connection

![Server](screenshots/11-server-database.png)

### 2. GET All Profiles

![GET All](screenshots/12-postman-get-all.png)

### 3. Filter by Professional Title

![Filter](screenshots/13-postman-filter.png)

### 4. Filter with No Matches

![No Matches](screenshots/14-postman-no-matches.png)

### 5. Create Profile - 201 Created

![Create](screenshots/15-postman-create.png)

### 6. GET Profile by ID

![GET by ID](screenshots/16-postman-get-by-id.png)

### 7. PostgreSQL Verification of Created Profile

![Database Create](screenshots/17-database-created-profile.png)

### 8. Update Profile - 200 OK

![Update](screenshots/18-postman-update.png)

### 9. PostgreSQL Verification of Updated Profile

![Database Update](screenshots/19-database-update.png)

### 10. Duplicate Email - 409 Conflict

![Duplicate Email](screenshots/20-postman-duplicate-email.png)

### 11. Missing Name - 400 Bad Request

![Missing Name](screenshots/21-postman-missing-name.png)

### 12. Invalid Profile ID - 400 Bad Request

![Invalid ID](screenshots/22-postman-invalid-id.png)

### 13. Delete Profile - 204 No Content

![Delete](screenshots/23-postman-delete-profile.png)

### 14. Deleted Profile - 404 Not Found

![Deleted Profile](screenshots/24-postman-deleted-profile-404.png)

### 15. Final GET All Profiles

![Final Profiles](screenshots/25-postman-final-get-all.png)

### 16. Invalid Email Format - 400 Bad Request

![Invalid Email](screenshots/26-postman-invalid-email.png)

### 17. Unknown Route - 404 Not Found

![Unknown Route](screenshots/27-postman-unknown-route.png)

## Reflection

Unlike the previous assignment, this application stores
profiles in PostgreSQL instead of an in-memory array.
This allows data to remain available after the Node.js
server is restarted.

One issue encountered during development was the DELETE
endpoint returning 200 OK instead of 204 No Content.
This was corrected and successfully tested in Postman.

The assignment helped me understand database connections,
SQL queries, MVC architecture, input validation,
and HTTP status codes.

## Conclusion

The project implements a REST API connected to PostgreSQL.
CRUD operations, title filtering, database updates,
and validation were successfully tested.

The final test confirmed that the three original profiles
remained after deleting the newly created profile.

## AI Assistance

ChatGPT was used to assist with code development,
debugging, documentation, and testing instructions.

The application was executed and tested locally,
and the screenshots show the actual testing results.
