# Pharmacy Order and Inventory Management System

# System Design Document

## 1. Project Overview

The Pharmacy Order and Inventory Management System is a backend REST API application developed using **Node.js**, **Express.js**, **PostgreSQL**, and **Redis**.

The system manages medicine inventory and customer orders while demonstrating modern backend engineering concepts including:

- MVC-based Layered Architecture
- RESTful APIs
- PostgreSQL Database Integration
- Redis Caching
- Redis Concurrency Control (Locking)
- Event-Driven Programming
- Logging
- Error Handling

---

# 2. Objective

The objective of this project is to build a scalable backend system that efficiently manages medicine inventory and customer orders while improving performance using Redis caching and ensuring data consistency using concurrency control.

---

# 3. Architecture

## Architecture Used

**MVC (Model-View-Controller) with Layered Architecture**

Since this is a backend-only application, there is no user interface (View). The client (Postman) communicates with the backend through REST APIs, and responses are returned in JSON format.

### Architecture Diagram

```text
                Client (Postman)
                      │
                      ▼
                Express Server
                      │
                      ▼
                   Routes
                      │
                      ▼
                 Controllers
                      │
                      ▼
                   Services
             ┌────────┴────────┐
             ▼                 ▼
       PostgreSQL           Redis
      (Database)      (Cache & Lock)
```

---

# 4. Layer Description

## Routes

The Routes layer defines all API endpoints and forwards incoming HTTP requests to the appropriate controller.

Examples:

- POST /medicines
- GET /medicines
- PUT /medicines/:id
- POST /orders

---

## Controllers

The Controller layer:

- Receives HTTP requests.
- Extracts request data.
- Calls the appropriate service method.
- Sends JSON responses to the client.

Controllers do not contain business logic.

---

## Services

The Service layer contains the core business logic.

Responsibilities include:

- Validating medicine availability
- Checking stock quantity
- Calculating order total
- Managing Redis cache
- Acquiring and releasing Redis locks
- Triggering low-stock events

---

## Repository

The Repository layer communicates directly with PostgreSQL.

Responsibilities include:

- Insert medicine
- Fetch medicines
- Update stock
- Create orders
- Retrieve order details

Separating SQL queries into repositories improves maintainability.

---

## PostgreSQL

PostgreSQL is the primary relational database.

It permanently stores:

- Medicines
- Orders

---

## Redis

Redis is used as an in-memory database for two purposes.

### 1. Caching

Frequently accessed medicine data is stored in Redis.

Cache Key:

```text
medicine_list
```

Whenever medicine data changes, the cache is deleted so that fresh data is loaded from PostgreSQL during the next request.

### 2. Concurrency Control

Redis locks prevent multiple users from updating the same medicine stock simultaneously.

Example Lock Key:

```text
lock:medicine:1
```

The lock is created using:

- NX → Create only if the key does not exist.
- EX → Automatically expire after a specified number of seconds.

This prevents race conditions and overselling.

---

# 5. Database Design

## Medicines Table

| Column | Type |
|---------|------|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR |
| category | VARCHAR |
| stock | INTEGER |
| price | DECIMAL |

---

## Orders Table

| Column | Type |
|---------|------|
| id | SERIAL PRIMARY KEY |
| user_id | INTEGER |
| medicine_id | INTEGER |
| quantity | INTEGER |
| total | DECIMAL |
| created_at | TIMESTAMP |

Relationship:

- One medicine can appear in multiple orders.
- Each order references one medicine.

---

# 6. API Design

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/medicines | Add Medicine |
| GET | /api/medicines | Retrieve Medicines |
| PUT | /api/medicines/:id/stock | Update Medicine Stock |
| GET | /api/medicines/low-stock | Get Low Stock Medicines |
| POST | /api/orders | Place Order |
| GET | /api/orders/:id | Get Order Details |

---

# 7. Business Logic

## Add Medicine

- Validate input.
- Insert medicine into PostgreSQL.
- Clear Redis cache.

---

## Get Medicines

- Check Redis cache.
- If cache exists, return cached data.
- Otherwise fetch data from PostgreSQL.
- Store the result in Redis.

---

## Place Order

Business Flow:

1. Validate medicine.
2. Check stock availability.
3. Acquire Redis lock.
4. Deduct stock.
5. Calculate total amount.
6. Save order in PostgreSQL.
7. Clear Redis cache.
8. Release Redis lock.

---

## Update Stock

- Update stock in PostgreSQL.
- If stock becomes less than 10, emit a low-stock event.

---

# 8. Redis Usage

## Caching Flow

```text
Client
   │
   ▼
GET /api/medicines
   │
   ▼
Redis
   │
   ├── Cache Hit
   │      │
   │      ▼
   │  Return Cached Data
   │
   └── Cache Miss
          │
          ▼
     PostgreSQL
          │
          ▼
     Store in Redis
          │
          ▼
     Return Response
```

---

## Concurrency Control Flow

```text
Customer A
    │
    ▼
Acquire Redis Lock
    │
    ▼
Update Stock
    │
    ▼
Release Lock

----------------------------

Customer B
    │
    ▼
Cannot Acquire Lock
    │
    ▼
Wait / Retry
```

---

# 9. Event-Driven Flow

The application uses **Node.js EventEmitter**.

Whenever medicine stock becomes less than **10**, the following flow occurs:

```text
Update Stock
      │
      ▼
Check Stock
      │
      ▼
Stock < 10
      │
      ▼
Emit "lowStock" Event
      │
      ▼
Event Listener
      │
      ▼
Display Low Stock Alert
```

Example Output:

```text
🚨 LOW STOCK ALERT

Medicine: Paracetamol

Current Stock: 5
```

---

# 10. Logging

Morgan middleware logs every HTTP request.

Example:

```text
GET /api/medicines 200 6 ms
```

Logged Information:

- HTTP Method
- Endpoint
- Status Code
- Response Time

---

# 11. Error Handling

The application implements centralized error handling using middleware and try-catch blocks.

Handled Errors:

- Invalid input
- Medicine not found
- Insufficient stock
- Database errors
- Internal server errors

Appropriate HTTP status codes such as **200**, **201**, **400**, **404**, and **500** are returned.

---

# 12. Conclusion

The Pharmacy Order and Inventory Management System demonstrates the implementation of a scalable backend application using Node.js, Express.js, PostgreSQL, and Redis.

The project follows an MVC-based layered architecture, improves performance using Redis caching, prevents concurrent stock updates using Redis locks, generates event-driven low-stock alerts, and implements structured logging and centralized error handling. This architecture makes the application modular, maintainable, and scalable.