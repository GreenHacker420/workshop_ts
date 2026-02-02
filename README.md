# Workshop TS - Hono API

A lightweight, high-performance REST API built with [Hono](https://hono.dev/), Node.js, and TypeScript. This project demonstrates a simple Todo management system.

## 🚀 Features

- **Fast & Lightweight**: Built on Hono, optimized for speed.
- **TypeScript**: Type-safe development.
- **RESTful API**: Full CRUD operations for Todos.
- **Clean Architecture**: Separation of concerns with controllers and routes.

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Hono](https://hono.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd workshop_ts
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Project

### Development Mode
Runs the server with hot reloading using `tsx`.
```bash
npm run dev
```

### Production Build
transpiles TypeScript to JavaScript and runs the server.
```bash
npm run build
npm start
```

The server will start at `http://localhost:8787`.

## 🔌 API Endpoints

### Todos

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/todos` | Get all todos | - |
| `GET` | `/todos/:id` | Get a specific todo | - |
| `POST` | `/todos` | Create a new todo | `{ "title": "string" }` |
| `PUT` | `/todos/:id` | Update a todo | `{ "title"?: "string", "completed"?: boolean }` |
| `DELETE` | `/todos/:id` | Delete a todo | - |

### Example Request (Create Todo)
```bash
curl -X POST http://localhost:8787/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Hono"}'
```

## 📂 Project Structure

```
src/
├── controllers/    # Request handlers & logic
├── routes/         # Route definitions
├── app.ts          # App configuration
└── index.ts        # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
