# Student Management REST API

A professional, feature-rich REST API for managing student records built with Node.js, Express.js, and MySQL. Includes a modern dashboard, API documentation page, and Postman collection.

Built as part of the Skillinf Full Stack Web Development Internship (Week 3).

## Features

### Core API
- **CRUD Operations** — Register, retrieve, update, and delete students
- **Search** — Search by name, email, or student ID
- **Filter** — Filter students by course
- **Pagination** — Page-based results with configurable page size
- **Sorting** — Sort by name, email, age, course, or date
- **Validation** — Input validation with detailed error messages
- **Duplicate Prevention** — Unique email and student ID enforcement

### Advanced
- MVC architecture (routes, controllers, config)
- Centralized error-handling middleware
- API request logging with colored output
- Parameterized SQL queries (SQL injection safe)
- Environment variable configuration
- Proper HTTP status codes

### Dashboard & Docs
- **Dashboard** — Modern SaaS-style UI with stats, course chart, student table, search, filter, pagination, add/edit/delete modals, dark mode
- **API Docs** — Interactive documentation page with endpoint details, examples, and status codes
- **Postman Collection** — 17 pre-built requests for testing

## Technology Stack

| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MySQL | Relational database |
| mysql2 | MySQL driver (promise-based) |
| dotenv | Environment variables |
| cors | Cross-origin support |

## Project Structure

```
student-api/
├── config/
│   └── db.js                   # MySQL connection pool
├── controllers/
│   └── studentController.js    # CRUD + stats handlers
├── middleware/
│   ├── logger.js               # Request logging
│   └── errorHandler.js         # Centralized error handler
├── public/
│   ├── index.html              # Dashboard UI
│   └── docs.html               # API documentation page
├── routes/
│   └── studentRoutes.js        # API route definitions
├── server.js                   # Express app entry point
├── setup.sql                   # Database creation script
├── .env.example                # Environment template
├── .gitignore
├── StudentManagementAPI.postman_collection.json
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** 18+ — https://nodejs.org
- **MySQL** 8.0+ — https://dev.mysql.com/downloads/installer/
- **Postman** (optional) — https://www.postman.com/downloads/

## Installation & Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd student-api
npm install
```

### 2. Set up MySQL database

Start MySQL, then run:

```bash
mysql -u root -p < setup.sql
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your MySQL password:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management
PORT=5000
```

### 4. Start the server

```bash
npm start
```

Output:
```
✦ Student Management API v2.0
  Dashboard: http://localhost:5000
  API Docs:  http://localhost:5000/docs
  API Base:  http://localhost:5000/api/students
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/students` | Register student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/stats` | Dashboard statistics |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

### Query Parameters (GET /api/students)

| Param | Description | Example |
|-------|-------------|---------|
| `search` | Search name/email/ID | `?search=john` |
| `course` | Filter by course | `?course=Computer Science` |
| `sort` | Sort field | `?sort=name` |
| `order` | Sort direction | `?order=asc` |
| `page` | Page number | `?page=2` |
| `limit` | Results per page | `?limit=10` |

### Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error |
| 404 | Not found |
| 409 | Duplicate entry |
| 500 | Server error |

## Testing with Postman

1. Open Postman
2. Click **Import** → select `StudentManagementAPI.postman_collection.json`
3. Run the 17 pre-built requests covering all endpoints and error cases

## Database Schema

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    age INT NOT NULL,
    student_id VARCHAR(50) NOT NULL UNIQUE,
    course VARCHAR(100) NOT NULL,
    year VARCHAR(10) DEFAULT '1st',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Screenshots

*Dashboard, API Docs, and Postman screenshots go in the `screenshots/` folder.*

## Author

Built as part of the Skillinf Full Stack Web Development Internship (Week 3).
