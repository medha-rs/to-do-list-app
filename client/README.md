# To-Do List App Frontend

A ReactJS frontend for the To-Do List application.

## Features

- Connects to the backend REST API for all CRUD operations on tasks
- UI to add, edit, delete, and view tasks
- Displays title, description, due date, and completion status for each task
- Users can mark tasks as completed; completed tasks are visually distinguished

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)
- Backend server running (see main project README for backend setup)

## Setup Instructions

1. **Navigate to the frontend directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure backend API URL (optional):**
   - By default, the app connects to `http://localhost:5000/api/tasks`.
   - To change, edit the `REACT_APP_API_URL` value in `client/.env`.

4. **Start the React development server:**
   ```bash
   npm start
   ```
   - The app will open at [http://localhost:3000](http://localhost:3000) in your browser.

5. **Usage:**
   - Add, edit, delete, and mark tasks as completed.
   - All changes are synced with the backend and MongoDB.

## Notes

- Ensure the backend server is running and accessible at the API URL specified in `.env`.
- For production, build the app with `npm run build`.

## License

MIT
