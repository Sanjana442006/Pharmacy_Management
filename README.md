# Pharmacy Order and Inventory Management System

## Overview

The Pharmacy Order and Inventory Management System is a backend REST API application developed using Node.js, Express.js, PostgreSQL, and Redis. It enables pharmacy administrators to manage medicine inventory and customer orders efficiently while demonstrating modern backend concepts such as MVC architecture, Redis caching, concurrency control, event-driven programming, logging, and error handling.

---

## Features

* Add new medicines
* View all medicines
* Update medicine stock
* View low-stock medicines
* Place customer orders
* Retrieve order details
* Redis caching for medicine list
* Redis locking for concurrency control
* Event-driven low stock alerts
* Centralized error handling
* Request logging using Morgan

---

## Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Redis
* Morgan
* EventEmitter

---

## Project Structure

```text
pharmacy-management
│
├── config
├── controllers
├── services
├── repositories
├── routes
├── middleware
├── events
├── server.js
├── package.json
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <https://github.com/Pranali-suvarna/pharmacy-management.git>
cd pharmacy-management
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=pharmacy_db

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

### Start PostgreSQL

Ensure PostgreSQL is running.

### Start Redis

```bash
docker start redis
```

### Run Project

```bash
node server.js
```

Server starts on:

```
http://localhost:3000
```

---

## APIs

* POST /medicines            --> Add Medicine
* GET /medicines             --> Get Medicine List
* PUT /medicines/:id         --> Update Medicine Stock
* GET /medicines/low-stock   --> Get Low Stock Medicines
* POST /orders               --> Place Order 
* GET /orders/:id            --> Get Order Details

---

## Assignment Requirements Covered

* RESTful APIs
* PostgreSQL Database
* Redis Caching
* Redis Concurrency Control
* Event-driven Programming
* Logging
* Error Handling

---

## Future Enhancements

* Authentication and Authorization
* AI-based Medicine Recommendation
* Email Notifications
* Dashboard Frontend
