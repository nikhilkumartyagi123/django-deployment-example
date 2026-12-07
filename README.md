# Employee Management System

A full-stack Employee Management System with an **ASP.NET Core 8 Web API** backend (EF Core + SQLite) and a **React (Vite)** frontend.

> The original Django project (`learning_templates/`) is left untouched and is unrelated to this app.

## Project structure

```
backend/EmployeeApi/     ASP.NET Core Web API
  Controllers/           EmployeesController (CRUD under /api/employees)
  Data/                  EmployeeDbContext (EF Core, SQLite)
  Migrations/            EF Core migrations (InitialCreate)
  Models/                Employee model
frontend/                React + Vite app
  src/api/               API client (fetch)
  src/components/        EmployeeList, EmployeeForm, DeleteConfirmation, SearchFilter
  .env                   VITE_API_BASE_URL (API base URL)
```

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) 18+ and npm

## Running the backend

```bash
cd backend/EmployeeApi
dotnet run
```

The API listens on `http://localhost:5000`. On startup it applies EF Core migrations automatically, creating `employees.db` (SQLite) in `backend/EmployeeApi/`. Swagger UI is available at `http://localhost:5000/swagger` in Development.

To manage migrations manually, install the EF tool (`dotnet tool install --global dotnet-ef --version 8.0.11`) and use e.g. `dotnet ef database update` or `dotnet ef migrations add <Name>`.

### API endpoints

| Method | Route                  | Description          |
| ------ | ---------------------- | -------------------- |
| GET    | `/api/employees`       | List all employees   |
| GET    | `/api/employees/{id}`  | Get employee by id   |
| POST   | `/api/employees`       | Create an employee   |
| PUT    | `/api/employees/{id}`  | Update an employee   |
| DELETE | `/api/employees/{id}`  | Delete an employee   |

Example request body:

```json
{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "email": "ada@example.com",
  "department": "Engineering",
  "position": "Engineer",
  "salary": 120000,
  "hireDate": "2024-01-15"
}
```

Emails must be unique (duplicates return `409 Conflict`).

### Configuration

`backend/EmployeeApi/appsettings.json`:

- `ConnectionStrings:EmployeeDb` – SQLite connection string (default `Data Source=employees.db`).
- `Cors:AllowedOrigins` – origins allowed by CORS (default `http://localhost:5173`, the Vite dev server).

## Running the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The API base URL is read from `VITE_API_BASE_URL` in `frontend/.env` (default `http://localhost:5000/api`); override it in `frontend/.env.local` if your API runs elsewhere.

Features: employee table, add/edit form (modal), delete confirmation, search by name, and filter by department.

Other scripts: `npm run build` (production build) and `npm run lint`.
