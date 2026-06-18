# Todo List Backend API

## Project Description

A secure Todo Management Backend API built using Node.js, Express.js, MySQL, and JWT Authentication.

Features:

* User Registration
* User Login
* JWT Authentication
* Create Todo
* View Todos
* Update Todo
* Delete Todo
* Pagination
* Filtering
* Sorting
* Role-Based Access Control (RBAC)
* Todo Categories
* Due Date Support
* Overdue Todos API
* Logging Middleware
* Centralized Error Handling
* Async Notification Logging
* Docker Support

---

## Project Setup

### Clone Repository

```bash
git clone <your-github-repository-url>
cd presidio-task2
```

### Install Dependencies

```bash
npm install
```

### Start Server

```bash
node server.js
```

Server runs on:

```text
http://localhost:3000
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=todo_db

JWT_SECRET=presidio_intern_2026
```

---

## Database Setup

Create Database:

```sql
CREATE DATABASE todo_db;
```

### Users Table

```sql
CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role ENUM('user','admin') DEFAULT 'user',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Todos Table

```sql
CREATE TABLE todos(
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT NOT NULL,
title VARCHAR(255) NOT NULL,
description TEXT,
status ENUM('PENDING','COMPLETED') DEFAULT 'PENDING',
category ENUM('Work','Personal','Learning') DEFAULT 'Personal',
due_date DATE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY(user_id) REFERENCES users(id)
);
```

---

## API Endpoints

### Authentication APIs

#### Register User

```http
POST /api/auth/register
```

Request:

```json
{
  "name":"Dhivya",
  "email":"dhivya@gmail.com",
  "password":"123456",
  "role":"admin"
}
```

---

#### Login User

```http
POST /api/auth/login
```

Request:

```json
{
  "email":"dhivya@gmail.com",
  "password":"123456"
}
```

---

### Todo APIs

All Todo APIs require JWT Token.

Header:

```http
Authorization: Bearer <TOKEN>
```

---

#### Create Todo

```http
POST /api/todos
```

Request:

```json
{
  "title":"Learn Docker",
  "description":"Complete Docker deployment",
  "status":"PENDING",
  "category":"Learning",
  "due_date":"2026-06-30"
}
```

---

#### Get All Todos

```http
GET /api/todos
```

---

#### Pagination

```http
GET /api/todos?page=1&limit=5
```

---

#### Filtering

```http
GET /api/todos?status=PENDING
```

---

#### Sorting

```http
GET /api/todos?sort=created_at
```

---

#### Update Todo

```http
PUT /api/todos/:id
```

---

#### Delete Todo

```http
DELETE /api/todos/:id
```

---

#### Overdue Todos

```http
GET /api/todos/overdue
```

Returns all overdue pending todos.

---

### Admin APIs (RBAC)

Only users with role = admin can access.

#### Get All Users

```http
GET /api/admin/users
```

---

#### Get All Todos

```http
GET /api/admin/todos
```

---

## Logging

Application logs are stored in:

```text
logs/app.log
```

Logged Events:

* User Login Attempts
* Todo Creation
* Todo Deletion
* Application Errors
* HTTP Requests

---

## Async Notification

When a Todo is created, an asynchronous background process logs:

```text
Notification sent successfully
```

without blocking the API response.

---

## Docker Commands

### Build Docker Image

```bash
docker build -t todo-api .
```

### Run Docker Container

```bash
docker run -p 3000:3000 todo-api
```

### View Running Containers

```bash
docker ps
```

### Stop Container

```bash
docker stop <container-id>
```

---

## Technologies Used

* Node.js
* Express.js
* MySQL
* JWT
* bcryptjs
* Winston
* Morgan
* Docker

---

## Author

Dhivya
Presidio Internship Assignment - Week 2
