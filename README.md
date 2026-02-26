# MEAN Full Stack Project

# Introduction / Overview

This project is a comprehensive full-stack MEAN application that demonstrates end-to-end development of modern web solutions using the MEAN stack along with additional integrations such as MySQL and third-party APIs. The application is structured into multiple sections, each focusing on a specific real-world functionality including product management, user authentication, order processing, and external weather data integration.

The backend is built using Node.js and Express to expose RESTful APIs, while MongoDB is used for managing product-related data. In addition, a relational database (MySQL) is integrated for handling user authentication with secure registration and login features. The frontend is developed using Angular 16 with Bootstrap to provide a responsive and user-friendly interface that interacts seamlessly with backend services.

Overall, this project simulates a real-world enterprise-style application where multiple modules, databases, and external APIs are integrated into a single cohesive system. It highlights the ability to design scalable APIs, manage multiple data sources, implement secure authentication, and build dynamic frontends that consume backend services efficiently.

# Key Features / Highlights

- Full-stack architecture using the MEAN stack (MongoDB, Express.js, Angular, Node.js).
- Product management module with complete CRUD operations using MongoDB.
- User registration and login functionality with MySQL integration and secure authentication.
- Order management APIs with Angular 16 frontend, MongoDB and Bootstrap-based responsive UI.
- Third-party weather API integration to fetch and display real-time weather data.
- RESTful API design with proper routing, validation, and error handling.
- Modular project structure separating backend services and frontend components.
- Integration of both NoSQL (MongoDB) and relational (MySQL) databases in one application.
- Scalable and extensible codebase suitable for real-world full-stack development scenarios.

---------------------------------------------------------------------

## Table of Contents

- [Project Sections](#project-sections)
- [Technologies](#technologies)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Folder Structure](#folder-structure)
- [Testing](#testing)
- [License](#license)

---------------------------------------------------------------------

## Project Sections

The application is divided into four major sections, each demonstrating a specific aspect of full-stack development and integration across different technologies and data sources.

### Section 1: Product Management (MEAN App)

This module provides complete CRUD (Create, Read, Update, Delete) functionality for managing product data. The backend is implemented using Node.js and Express, while MongoDB is used as the primary database for storing product information. RESTful APIs are exposed to perform all product-related operations, and the module can be connected to an Angular frontend for managing products through a user interface.

Key capabilities:
- Create, view, update, and delete products.
- MongoDB integration using Mongoose models.
- RESTful API design with proper validation and error handling.
- Modular route and controller structure.

### Section 2: User Authentication (MySQL Integration)

This section handles user registration and login functionality using a relational database (MySQL). It demonstrates how a MEAN-based application can integrate with MySQL for authentication-related features. Passwords are securely stored using hashing, and login functionality validates user credentials before granting access.

Key capabilities:
- User registration with input validation.
- Secure login with password hashing.
- MySQL database integration for user data.
- Separation of authentication routes and services.

### Section 3: Order Management (API + Angular 16 Frontend)

This module focuses on order-related operations and includes both backend APIs, MongoDB and an Angular 16 frontend interface styled with Bootstrap. Users can perform CRUD operations on orders through the UI, which communicates with the backend via HTTP services. This section demonstrates seamless interaction between a modern Angular frontend and RESTful backend APIs.

Key capabilities:
- Order CRUD APIs using Express.
- Angular 16 frontend for managing orders.
- Bootstrap-based responsive UI components.
- HTTP client services to consume backend APIs.

### Section 4: Weather API Integration (Third-Party API)

This section demonstrates integration with an external weather service API. The Angular frontend fetches real-time weather data such as city, temperature, humidity, and conditions, and displays it dynamically to the user. It showcases how third-party APIs can be incorporated into a full-stack application.

Key capabilities:
- Integration with an external weather API.
- Real-time data fetching and display in Angular.
- Error handling for API failures.
- Dynamic UI updates based on API responses.

---------------------------------------------------------------------

## Technologies

This project uses a combination of frontend, backend, database, and external integration technologies to build a complete full-stack application.

### Frontend
- Angular 16 – Component-based frontend framework for building dynamic single-page applications.
- Bootstrap 5 – Responsive UI styling and layout components.
- TypeScript – Strongly typed language for scalable Angular development.

### Backend
- Node.js 16 – JavaScript runtime for building scalable server-side applications.
- Express.js – Web framework for creating RESTful APIs and handling routing.
- JWT (JSON Web Tokens) – Secure authentication and authorization mechanism.

### Databases
- MongoDB – NoSQL database for storing product-related, order-related data.
- MySQL – Relational database used for user authentication and login functionality.

### API Integration
- Third-party Weather API – Fetches real-time weather information (city, temperature, humidity, conditions).

### Testing & Tools
- Jest – Unit testing framework for backend services.
- Angular CLI – Tooling for generating and managing Angular project structure(Jasmine and Karma framework).
- npm – Package manager for installing project dependencies.

---------------------------------------------------------------------

## Prerequisites

Before setting up and running this application, ensure that the following tools and software are installed on your system.

### Required Software

- Node.js (v16.14.0 or v18.10.0)
- npm (comes bundled with Node.js)
- Angular CLI (version 16.2.0 for running the Angular frontend)
- MongoDB (local installation or MongoDB Compass/Atlas)
- MySQL Server/ Workbench (for user authentication database)
- Git (for cloning and version control)
- Postman – For testing REST API endpoints
- VS Code – Recommended code editor for development
- MySQL Workbench – GUI tool for managing MySQL databases

### Verify Installations

You can verify the installations using the following commands:

In your bash/CMD terminal:
node -v
npm -v
ng version
mongod --version
mysql --version
git --version

---------------------------------------------------------------------

## Installation

Follow the steps below to set up the project locally on your machine.

### 1. Clone the Repository

In your bash/CMD terminal:
git clone https://github.com/yourusername/mean-fullstack-project.git
cd mean-fullstack-project

2. Install Backend Dependencies

Navigate to the root folder (where package.json for the backend(server folder) exists) and run:

In your bash/CMD terminal:
cd server/mean-product-api
npm install

3. Configure Environment Variables

Create a .env file in the root directory and add the following configuration:

# Backend Port
PORT=3000

# MongoDB Configuration (Section 1 - Products)
MONGO_URI=mongodb://127.0.0.1:27017/mean_products(Database name)

# MySQL Configuration (Section 2 - Users)
MYSQL_HOST=127.0.0.1
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=mean_auth(Database name)

# JWT Secret for Authentication
JWT_SECRET=your_jwt_secret_key

# Weather API Key (Section 4)
WEATHER_API_KEY=your_weather_api_key

Ensure that MongoDB and MySQL servers are running before starting the application. Also, create two collections named "products" and "orders" in "mean_products" database in MongoDB. Also, create a table named "users" with columns "username"(VARCHAR(100)), "password"(VARCHAR(255)) in "mean_auth" database in MySQL.

4. Install Frontend Dependencies (Angular App)

If your Angular frontend is inside a client/ folder:

In your second bash/CMD terminal:
cd client/mean-product-client
npm install

After installation, return to the project root when needed:

In your bash/CMD terminal:
cd ..

---------------------------------------------------------------------

## Running the Application

After completing the installation and configuration steps, you can start the backend server and Angular frontend as described below.

### 1. Start the Backend Server

Open a new terminal and navigate to the node.js/express.js project folder (i.e. server/):

From the project root directory (where the main `package.json` is located), run:

In your bash/CMD terminal:
cd server/mean-product-api
npm start

The backend server will start on:

http://localhost:3000

Available API base routes:

- /api/products – Product management (Section 1)

- /api/  – User authentication (Section 2)

- /api/orders – Order management (Section 3)

Ensure that MongoDB and MySQL services/servers are running before starting the backend/application. Also, create two collections named "products" and "orders" in "mean_products" database in MongoDB. Also, create a table named "users" with columns "username"(VARCHAR(100)), "password"(VARCHAR(255)) in "mean_auth" database in MySQL.

2. Start the Angular Frontend

Open a new terminal and navigate to the Angular project folder (i.e. client/):

In your second bash/CMD terminal:
cd client/mean-product-client
npx ng serve

The Angular application will run on:

http://localhost:4200

The frontend communicates with the backend APIs to perform product, user, and order operations, and also fetches weather data from the third-party weather API.

3. Build for Production (Optional)

To create a production build of the Angular app:

In your second bash/CMD terminal:
cd client
npx ng build --configuration production

The compiled files will be generated in the dist/ folder and can be served using any static web server.

---------------------------------------------------------------------

## Running the Project Locally

This repository contains a full-stack MEAN application with separate frontend (Angular) and backend (Node.js + Express) projects.

### Project Structure

```
mean-product-app/
 ├── client/mean-product-client   # Angular frontend
 ├── server/mean-product-api      # Node.js backend API
 └── README.md
```

---

## Prerequisites

Make sure the following are installed on your system:

* Node.js (v16+ recommended)
* npm
* Angular CLI (`npm install -g @angular/cli`)
* MongoDB (running locally)
* MySQL (running locally)

---

## ▶ Steps to Run the Application

### 1️⃣ Start Backend (Node.js API)

In your bash/CMD terminal:

cd server/mean-product-api
npm install
npm start
```

Backend will run on:

```
http://localhost:3000
```

---

### 2️⃣ Start Frontend (Angular App)

In your second bash/CMD terminal:

cd client/mean-product-client
npm install
npx ng serve
```

Frontend will run on:

```
http://localhost:4200
```

---

## Usage

1. Ensure backend server is running
2. Start Angular frontend
3. Open browser and navigate to:

```
http://localhost:4200
```

The Angular application will communicate with the Node.js API to perform CRUD operations on products.

---------------------------------------------------------------------

## API Endpoints

The backend exposes RESTful APIs for managing Products, Users, and Orders.  
All endpoints are prefixed with:

http://localhost:3000/api

---

### Section 1: Product APIs

Base Route:
http://localhost:3000/api/products

| Method | Endpoint              | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | /products             | Retrieve all products           |
| GET    | /products/:id         | Retrieve a product by ID        |
| POST   | /products             | Create a new product            |
| PUT    | /products/:id         | Update an existing product      |
| DELETE | /products/:id         | Delete a product by ID          |

Example Request (Create Product):

POST /api/products
Content-Type: application/json

{
  "name": "Sample Product",
  "price": 999,
  "description": "Product description"
}

---

### Section 2: User Authentication APIs

Base Route:
http://localhost:3000/api/users

| Method | Endpoint     | Description              |
|--------|--------------|--------------------------|
| POST   | /register    | Register a new user      |
| POST   | /login       | Authenticate user login  |

Example Request (Register):

POST /api/users/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}

---

### Section 3: Order APIs

Base Route:
http://localhost:3000/api/orders

| Method | Endpoint           | Description                  |
|--------|-------------------|------------------------------|
| GET    | /orders            | Retrieve all orders          |
| GET    | /orders/:id        | Retrieve an order by ID      |
| POST   | /orders            | Create a new order           |
| PUT    | /orders/:id        | Update an order              |
| DELETE | /orders/:id        | Delete an order              |

Example Request (Create Order):

POST /api/orders
Content-Type: application/json

{
  productIds: ["6996d2e2eec8003169c82661"]
  totalAmount: 3000
  userId: "1"
}

---

### Section 4: Weather API Integration

The frontend integrates with a third-party weather service using the configured:

WEATHER_API_KEY

Weather data is fetched dynamically from the Angular frontend and displayed to the user.

Example Data Displayed:
- City
- Temperature
- Humidity
- Weather Condition

Note: The weather API key must be configured in the `.env` file before running the application.

---------------------------------------------------------------------

## Folder Structure

The project follows a modular full-stack structure separating backend and frontend logic for better scalability and maintainability.

mean-fullstack-project/
│
├── client/                     # Angular 16 frontend application
│   ├── src/
│   │   ├── app/                # Angular components, services, modules
│   │   ├── assets/             # Static assets
│   │   └── environments/       # Angular environment configuration
│   └── angular.json
│
├── server/ (separated)      # Backend folder (if structured    separately)
│
├── controllers/                # Express controllers (Products, Users, Orders)
├── models/                     # Database models (MongoDB + MySQL)
├── routes/                     # API route definitions
├── middlewares/                # Custom middleware (auth, error handling, etc.)
│
├── .env                        # Environment variables (NOT committed)
├── .gitignore                  # Git ignore rules
├── package.json                # Backend dependencies and scripts
├── package-lock.json
└── README.md                   # Project documentation

Structure Explanation

- client/ → Contains the Angular frontend (UI, components, services).

- controllers/ → Business logic for handling API requests.

- models/ → Database schemas and configurations (MongoDB & MySQL).

- routes/ → Express route mappings.

- middlewares/ → Authentication and error-handling middleware.

- .env → Stores environment variables (should be excluded via .gitignore).

- package.json → Defines backend dependencies and scripts.

This structure keeps frontend and backend responsibilities clearly separated while maintaining a single unified repository.

---------------------------------------------------------------------

## Testing

The application can be tested at both backend and frontend levels to ensure all modules (Products, Users, Orders, and Weather API integration) are functioning correctly.

### Backend API Testing

You can test the REST APIs using tools such as:
- Postman
- cURL
- Thunder Client (VS Code extension)

Steps:
1. Start the backend server:
In your bash/CMD terminal:
   cd server/mean-product-api
   npm start

2. Use Postman or any API client to hit the endpoints:

- Products: http://localhost:3000/api/products

- Users: http://localhost:3000/api/users

- Orders: http://localhost:3000/api/orders

Verify that each endpoint correctly handles:

- Successful responses (200 / 201)

- Validation errors (400)

- Not found responses (404)

- Server errors (500)

Frontend Testing (Angular)

1. Start the Angular application:

In your second bash/CMD terminal:
cd client/mean-product-client
npx ng serve

2. Open the browser at:

http://localhost:4200

3. Test the following functionalities:

- Product CRUD operations

- User registration and login flows

- Order creation and updates

- Weather widget displaying real-time data

Unit Testing (Include both Frontend and Backend)

The individual unit tests are written and configured (e.g., using Jest for backend in the tests folder or Angular TestBed for frontend in the individual component's spec file.), run:

In your bash/CMD terminal:
npm test - for backend node.js application.(cd server/ mean-product-api). 
npx ng test - for frontend angular application. (cd client/ mean-product-client, Second Terminal).

This will execute the test suites and display results in the terminal.

Manual Test Checklist

- Create, update, and delete products successfully

- Register and log in users with valid credentials

- Perform CRUD operations on orders via UI

- Verify weather data loads correctly using the API key

- Confirm proper error messages appear for invalid inputs

---------------------------------------------------------------------

## License

This project is licensed under the MIT License.

You are free to use, modify, and distribute this software for personal or commercial purposes, provided that the original copyright notice and permission notice are included in all copies or substantial portions of the software.

See the LICENSE file for more details.

---------------------------------------------------------------------





