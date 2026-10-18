# Practical 5 - Task Manager REST API with MongoDB & Mongoose

A RESTful Task Management API built using **Node.js**, **Express.js**, and **MongoDB** with **Mongoose ODM**. This project provides full CRUD (Create, Read, Update, Delete) functionality for tasks with custom logging, centralized error handling, and MongoDB schema validation.

---

## 📋 Features

- **Full CRUD Support**: Manage tasks seamlessly with Create, Read, Update, and Delete endpoints.
- **MongoDB & Mongoose**: Object Data Modeling (ODM) with schema validation and automatic timestamps.
- **Custom Middleware**:
  - Request logger tracking method, URL, and timestamp.
  - Centralized error handler managing validation errors, invalid ObjectIDs (`CastError`), and general server errors.
- **Environment Configuration**: Easy environment setup using `dotenv` for port and MongoDB connection URI.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/) (v5)
- **Database**: [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- **ODM**: [Mongoose](https://mongoosejs.com/)
- **Dev Tool**: [Nodemon](https://nodemon.io/)

---

## 📁 Project Structure

```text
24CS015_Prac-5_awdf/
│
├── middleware/
│   ├── errorHandler.js       # Global error handler middleware
│   └── logger.js             # Request logging middleware
│
├── models/
│   └── Task.js               # Mongoose Task schema & model
│
├── routes/
│   └── taskRoutes.js         # API route handlers for /tasks
│
├── .env.example              # Example environment variables
├── app.js                    # Main application entry point
├── package.json              # Project dependencies and scripts
└── README.md                 # Project documentation
```

---

## ⚙️ Installation & Setup

### 1. Clone or Open the Repository

Navigate to the project directory:

```bash
cd 24CS015_Prac-5_awdf
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env
```

Ensure the `.env` file contains your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskdb
```

> **Note**: For MongoDB Atlas, use your cloud connection string format:
> `mongodb+srv://<username>:<password>@cluster0.mongodb.net/taskdb?retryWrites=true&w=majority`

### 4. Run the Server

- **Development mode** (with auto-restart using Nodemon):
  ```bash
  npm run dev
  ```
- **Production mode**:
  ```bash
  npm start
  ```

The server will be available at: `http://localhost:5000`

---

## 🗄️ Task Data Model

Each task document contains the following schema:

| Field | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `String` | Yes | - | Title of the task |
| `description` | `String` | No | - | Detailed description |
| `completed` | `Boolean` | No | `false` | Completion status |
| `createdAt` | `Date` | No | `Date.now` | Creation timestamp |

---

## 🚀 API Endpoints

Base URL: `http://localhost:5000/tasks` *(Also supports `/taskes`)*

### 1. Get All Tasks
- **URL**: `GET /tasks`
- **Response**: `200 OK`
```json
[
  {
    "_id": "67123456789abcdef0123456",
    "title": "Complete Practical 5",
    "description": "Implement CRUD operations with Mongoose",
    "completed": false,
    "createdAt": "2026-10-18T16:30:00.000Z"
  }
]
```

---

### 2. Create a Task
- **URL**: `POST /tasks`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "title": "Complete Practical 5",
  "description": "Implement CRUD operations with Mongoose",
  "completed": false
}
```
- **Response**: `201 Created`
```json
{
  "message": "Task created successfully",
  "task": {
    "_id": "67123456789abcdef0123456",
    "title": "Complete Practical 5",
    "description": "Implement CRUD operations with Mongoose",
    "completed": false,
    "createdAt": "2026-10-18T16:30:00.000Z"
  }
}
```

---

### 3. Update a Task
- **URL**: `PUT /tasks/:id`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "completed": true
}
```
- **Response**: `200 OK`
```json
{
  "message": "Task updated successfully",
  "task": {
    "_id": "67123456789abcdef0123456",
    "title": "Complete Practical 5",
    "description": "Implement CRUD operations with Mongoose",
    "completed": true,
    "createdAt": "2026-10-18T16:30:00.000Z"
  }
}
```

---

### 4. Delete a Task
- **URL**: `DELETE /tasks/:id`
- **Response**: `200 OK`
```json
{
  "message": "Task deleted successfully"
}
```

---

## ⚠️ Error Handling

- **400 Bad Request**: Mongoose validation error (e.g. missing `title`) or invalid ObjectId format (`CastError`).
- **404 Not Found**: Task ID not found or invalid route path.
- **500 Internal Server Error**: Unexpected server-side failures.
