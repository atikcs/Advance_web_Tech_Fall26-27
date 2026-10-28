# Lab Task 1: Product and Employee Management

| Detail | Value |
| --- | --- |
| 
| Name | Atik Foisal |
| Student ID | 23-54435-3 |
| Section | B |

A NestJS API for managing products and employees using PostgreSQL
and TypeORM.

## Requirements

- Node.js and npm
- PostgreSQL
- Postman for testing

## Database Setup

Create a PostgreSQL database named `shop_inventory_lab`.

Using pgAdmin, open the Query Tool for an existing database and run:

```sql
CREATE DATABASE shop_inventory_lab;
```

Alternatively, use Databases → Create → Database in pgAdmin.
Use only one method; do not create it again if it already exists.

Copy `.env.example` to `.env` in the project root.

Update `.env` with your PostgreSQL username, password, port,
and database name.

Do not commit your real `.env` file.

## Install and Run

Open a terminal inside the `product-management` folder.

Install dependencies:

```powershell
npm.cmd install
```

Create the database tables:

```powershell
npm.cmd run migration:run
```

Start the application:

```powershell
npm.cmd run start:dev
```

Base URL:

```text
http://localhost:5000
```

Health check:

```text
GET http://localhost:5000/health
```

Expected response:

```text
Service is healthy!
```

## Product Fields

- id: Generated integer ID
- name: String
- category: String
- price: Number
- quantity: Integer

## Employee Fields

- id: Generated integer ID
- name: String
- email: String
- phone: String
- password: Dummy password string
- age: Integer
- yearsOfWorking: Integer

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /products | Create a product |
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| PATCH | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |
| POST | /employees | Create an employee |
| GET | /employees | Get all employees |
| GET | /employees/:id | Get an employee by ID |
| PATCH | /employees/:id | Update an employee |
| DELETE | /employees/:id | Delete an employee |

## Postman Screenshots

Capture screenshots from the running application and save them
inside `screenshots/` with these names:

1. `01-create.png`
2. `02-get-all.png`
3. `03-get-by-id.png`
4. `04-update.png`
5. `05-confirm-update.png`
6. `06-delete.png`
7. `07-confirm-delete.png`

The GET-all screenshot must show at least two products.

Each screenshot must show the HTTP method, full request URL,
response status, and response body when present.

POST and PATCH screenshots must also show the JSON request body.

## Submission

Include the source code, screenshots, README, package.json,
package-lock.json, .env.example, and project configuration files.

Exclude node_modules, dist, and the real .env file.