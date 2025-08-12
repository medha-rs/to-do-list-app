# To-Do List App Backend

A basic Node.js/Express backend with MongoDB for a To-Do List application.

## Features

- Task model: `title` (required), `description` (optional), `dueDate` (optional), `isCompleted` (boolean)
- RESTful APIs to add, edit, delete, retrieve, and mark tasks as completed

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/) (local or cloud instance)

## Setup Instructions

1. **Clone the repository** (if not already in your project directory):

   ```bash
   git clone <repo-url>
   cd to-do-list-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   - Copy `.env.example` to `.env` and update `MONGODB_URI` if needed:

     ```bash
     cp .env.example .env
     ```

   - Edit `.env` to set your MongoDB connection string.

4. **Start the backend server:**

   - For development (with auto-reload):

     ```bash
     npm run dev
     ```

   - For production:

     ```bash
     npm start
     ```

5. **API Endpoints:**

   - Base URL: `http://localhost:5000/api/tasks`

   | Method | Endpoint                | Description                |
   |--------|-------------------------|----------------------------|
   | GET    | `/api/tasks`            | Get all tasks              |
   | GET    | `/api/tasks/:id`        | Get a single task by ID    |
   | POST   | `/api/tasks`            | Create a new task          |
   | PUT    | `/api/tasks/:id`        | Update a task              |
   | DELETE | `/api/tasks/:id`        | Delete a task              |
   | PATCH  | `/api/tasks/:id/complete` | Mark task as completed   |

   - Example Task object:
     ```json
     {
       "title": "Buy groceries",
       "description": "Milk, Bread, Eggs",
       "dueDate": "2025-04-10T00:00:00.000Z",
       "isCompleted": false
     }
     ```

## License

MIT
