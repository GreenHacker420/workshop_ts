# Workshop TS - Hono API

A production-ready, high-performance REST API built with [Hono](https://hono.dev/), Node.js, and TypeScript. This project demonstrates a robust Todo management system using modern clean architecture.

## 🚀 Features

- **Fast & Lightweight**: Built on Hono, optimized for speed.
- **Strict Validation**: Powered by **Zod** for bulletproof input/output validation.
- **OpenAPI & Swagger**: Auto-generated API documentation and interactive UI.
- **Clean Architecture**: Class-based controller/route structure with dependency injection.
- **Standardized Responses**: Consistent success/error response envelopes.
- **TypeScript**: 100% type-safe.

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Hono](https://hono.dev/)
- **Validation**: [Zod](https://zod.dev/)
- **Docs**: [Swagger UI](https://swagger.io/tools/swagger-ui/) & [OpenAPI](https://www.openapis.org/)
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

The server will start at `http://localhost:8787` and redirect you to the Swagger UI.

## 📚 API Documentation

Interactive API documentation is available via Swagger UI.

- **Swagger UI**: [http://localhost:8787/swagger](http://localhost:8787/swagger)
- **OpenAPI Spec**: [http://localhost:8787/doc](http://localhost:8787/doc)

## 🔌 API Endpoints (Quick Reference)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/todos` | List all todos |
| `GET` | `/todos/:id` | Get a specific todo |
| `POST` | `/todos` | Create a new todo |
| `PUT` | `/todos/:id` | Update a todo |
| `DELETE` | `/todos/:id` | Delete a todo |

*Check the Swagger UI for full details on parameters and response schemas.*

## 📂 Project Structure

```
src/
├── controllers/    # Request handlers (Class-based)
├── routes/         # OpenAPI Route definitions
├── schemas/        # Zod validation schemas
├── shared/         # Shared utilities (BaseController, common schemas)
├── app.ts          # App configuration & setup
└── index.ts        # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
