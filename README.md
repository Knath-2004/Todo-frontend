<div align="center">

# 📝 Todo Management System

### Clean • Responsive • Full-Stack Todo Planner built with Spring Boot and React

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1200&center=true&vCenter=true&width=1050&lines=Plan+Tasks.+Track+Progress.+Stay+Organized.;Spring+Boot+Backend+%2B+React+Frontend;Priority+Based+Todo+Management;Search%2C+Status+Tracking+%2B+Responsive+Dashboard" alt="Typing SVG" />

<br/>

<img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk" />
<img src="https://img.shields.io/badge/Spring_Boot-3.5.16-6DB33F?logo=springboot&logoColor=white" />
<img src="https://img.shields.io/badge/React-19.2.7-61DAFB?logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/REST-API-blue" />
<img src="https://img.shields.io/badge/Maven-Build-C71A36?logo=apachemaven" />
<img src="https://img.shields.io/badge/Vite-8.1.0-646CFF?logo=vite&logoColor=white" />

<br/><br/>

<a href="https://github.com/Knath-2004/Todo-backend">Backend Repository</a>
&nbsp;&nbsp;•&nbsp;&nbsp;
<a href="https://github.com/Knath-2004/Todo-frontend">Frontend Repository</a>

</div>

---

## 📌 Project Overview

The **Todo Management System** is a full-stack productivity application that helps users create, organize, search, update, and delete tasks in a simple dashboard-style interface.

The backend is built with **Spring Boot** and exposes REST APIs for todo CRUD operations. The frontend is built with **React** and **Vite**, providing a responsive interface to add todos, filter by title, and view task counts by status.

The project follows a straightforward workflow:

> **User opens dashboard → creates todo → backend stores record → frontend refreshes list → user searches or deletes tasks**

---

## ✨ Features

- Create new todos with title, description, priority, status, and due date
- View all todos in a clean dashboard
- Search todos by title
- Track todo priority using color-coded badges
- Track todo status using labels
- Delete todos with confirmation
- View summary counts for total, pending, and completed todos
- Responsive React UI
- Spring Boot REST backend
- PostgreSQL persistence
- CORS-enabled frontend/backend communication

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    USER[User] --> FE[React Frontend]
    FE -->|Axios REST Calls| API[Spring Boot REST API]

    API --> CTRL[TodoController]
    CTRL --> SVC[TodoServiceImpl]
    SVC --> REPO[TodoRepository]
    REPO --> DB[(PostgreSQL)]

    DB --> REPO
    REPO --> SVC
    SVC --> CTRL
    CTRL --> FE
```

---

## 🔄 Complete Workflow

```mermaid
flowchart TD
    A[Open Todo Dashboard] --> B[Load Existing Todos]
    B --> C[Create New Todo]
    C --> D[Enter Title / Description / Priority / Status / Due Date]
    D --> E[Click Add Todo]
    E --> F[Send POST Request to Backend]
    F --> G[Spring Boot Controller]
    G --> H[Service Adds createdAt]
    H --> I[Save Todo in PostgreSQL]
    I --> J[Return Saved Todo]
    J --> K[Frontend Refreshes List]

    K --> L[Search Todos by Title]
    K --> M[View Priority and Status]
    K --> N[Delete Todo]
    N --> O[Confirm Delete]
    O --> P[Send DELETE Request]
    P --> Q[Refresh Dashboard]
```

---

## 🧩 Backend Workflow

```mermaid
sequenceDiagram
    actor User
    participant UI as React Dashboard
    participant API as TodoController
    participant Service as TodoServiceImpl
    participant Repo as TodoRepository
    participant DB as PostgreSQL

    User->>UI: Add a new todo
    UI->>API: POST /api/todos
    API->>Service: createTodo(todo)
    Service->>Service: set createdAt
    Service->>Repo: save(todo)
    Repo->>DB: INSERT row
    DB-->>Repo: Saved entity
    Repo-->>Service: Todo saved
    Service-->>API: Todo response
    API-->>UI: JSON
    UI->>UI: Refresh todo list
```

---

## 📋 Todo Lifecycle

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> COMPLETED
    COMPLETED --> [*]
```

### Priority Levels

```text
LOW
MEDIUM
HIGH
```

### Status Values

```text
PENDING
COMPLETED
```

---

## 🎨 Frontend Workflow

```mermaid
flowchart LR
    APP[App.jsx] --> DASH[Dashboard.jsx]
    DASH --> FORM[Todo Form]
    DASH --> SEARCH[Search Filter]
    DASH --> STATS[Summary Cards]
    DASH --> LIST[Todo Cards]
    DASH --> API[services/todoService.js]
```

### Frontend Responsibilities

- Load todo list on page open
- Collect form input values
- Validate title before submission
- Call backend APIs using Axios
- Filter todos by search text
- Render status counters
- Delete todos with confirmation
- Display todo cards with priority badges

---

## 📡 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/todos` | Get all todos |
| `GET` | `/api/todos/{id}` | Get todo by ID |
| `POST` | `/api/todos` | Create todo |
| `PUT` | `/api/todos/{id}` | Update todo |
| `DELETE` | `/api/todos/{id}` | Delete todo |
| `GET` | `/api/todos/hello` | Test controller availability |

---

## 🗄️ Data Model

```mermaid
erDiagram
    TODO {
        long id PK
        string title
        string description
        string priority
        string status
        date dueDate
        datetime createdAt
    }
```

### Entity Fields

- **id** — primary key
- **title** — todo title
- **description** — detailed note
- **priority** — LOW / MEDIUM / HIGH
- **status** — PENDING / COMPLETED
- **dueDate** — task deadline
- **createdAt** — timestamp set by backend

---

## 🛠️ Technology Stack

### Backend
- Java 17
- Spring Boot 3.5.16
- Spring Web
- Spring Data JPA
- Spring Validation
- PostgreSQL
- Maven
- Lombok

### Frontend
- React 19.2.7
- Vite 8.1.0
- Axios
- Plain CSS

---

## 📂 Project Structure

### Backend

```text
Todo-backend/
├── src/main/java/com/kamal/todo_backend/
│   ├── config/
│   ├── controller/
│   ├── entity/
│   ├── repository/
│   └── service/
└── src/main/resources/application.properties
```

### Frontend

```text
Todo-frontend/
├── src/
│   ├── pages/Dashboard.jsx
│   ├── services/todoService.js
│   ├── App.jsx
│   └── styles
└── vite.config.js
```

---

## 🚀 Local Setup

### Backend

```bash
git clone https://github.com/Knath-2004/Todo-backend.git
cd Todo-backend/todo_backend/todo_backend
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### Frontend

```bash
git clone https://github.com/Knath-2004/Todo-frontend.git
cd Todo-frontend/todo-frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## ⚙️ Database Configuration

The backend uses PostgreSQL by default.

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/tododb
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
server.port=8080
```

---

## 🧪 End-to-End Testing Checklist

- [ ] Start PostgreSQL
- [ ] Start backend on port 8080
- [ ] Start frontend on port 5173
- [ ] Add a new todo
- [ ] Verify `createdAt` is saved
- [ ] Search todo by title
- [ ] Check total / pending / completed counts
- [ ] Delete a todo
- [ ] Confirm the dashboard refreshes
- [ ] Verify CORS works between frontend and backend

---

## 🔮 Future Enhancements

- [ ] Edit todo from frontend
- [ ] Due-date reminders
- [ ] JWT authentication
- [ ] User login and registration
- [ ] Todo categories/tags
- [ ] Drag-and-drop task board
- [ ] Priority filters
- [ ] Sort by due date
- [ ] Pagination
- [ ] Dark mode UI
- [ ] Docker Compose setup
- [ ] GitHub Actions CI/CD
- [ ] Hosted deployment

---

## ⭐ Support

If you like this project, consider giving it a **Star ⭐** on GitHub.

<div align="center">

### Built with ☕ Spring Boot • ⚛️ React • 🐘 PostgreSQL • ⚡ Vite

**Stay organized. Track progress. Finish tasks.**

</div>
