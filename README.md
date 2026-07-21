# Inventory & Sales Backend API

A RESTful backend API for managing store inventory, suppliers, customers, and sales — built as a backend capstone project. Supports role-based access for **Owners** and **Cashiers**, automatic stock management on sale, and sales reporting/analytics.

## Features

- JWT authentication with bcrypt password hashing
- Role-based authorization (Owner / Cashier)
- Full CRUD for Products, Suppliers, and Customers
- Sales processing with atomic stock decrement (MongoDB transactions)
- Low-stock alert endpoint
- Sales report endpoint (revenue totals, top-selling products, date range filtering)
- Pagination, filtering, sorting, and search across major resources
- Centralized input validation (express-validator)
- Global error handling with consistent JSON error responses
- MVC architecture with a dedicated service layer for business logic

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Auth:** JSON Web Tokens (JWT), bcryptjs
- **Validation:** express-validator
- **Other:** cors, morgan, dotenv

## Project Structure

```
inventory-sales-backend/
├── src/
│   ├── config/          # DB connection, env config
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Request handlers
│   ├── routes/          # Express routers
│   ├── middlewares/     # Auth, role, validation, error handling
│   ├── validators/      # express-validator rule sets
│   ├── services/        # Business logic (sale processing, reports)
│   ├── utils/           # ApiError, catchAsync, ApiFeatures, token generator
│   └── app.js           # Express app setup
├── server.js             # Entry point
├── .env.example
└── README.md
```

## User Roles

| Role | Permissions |
|---|---|
| **Owner** | Full access: manage products, suppliers, customers, view reports and low-stock alerts, record sales |
| **Cashier** | Record sales, view products, manage customers — cannot manage suppliers, edit/delete products, or view reports |

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (required — sales use multi-document transactions, which need a replica set; local standalone MongoDB will not work)

### Installation

```bash
git clone <your-repo-url>
cd inventory-sales-backend
npm install
```

### Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

### Run Locally

```bash
npm run dev     # development, with nodemon
npm start        # production
```

Server runs at `http://localhost:5000`. Health check: `GET /api/health`

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user (owner/cashier) |
| POST | `/api/auth/login` | Public | Log in and receive a JWT |

### Products
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/products` | Authenticated | List products (supports `?search=&sort=&page=&limit=&category=`) |
| GET | `/api/products/low-stock` | Owner | Products at or below reorder level |
| GET | `/api/products/:id` | Authenticated | Get single product |
| POST | `/api/products` | Owner | Create product |
| PATCH | `/api/products/:id` | Owner | Update product |
| DELETE | `/api/products/:id` | Owner | Delete product |

### Suppliers
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/suppliers` | Owner | List suppliers |
| GET | `/api/suppliers/:id` | Owner | Get single supplier |
| POST | `/api/suppliers` | Owner | Create supplier |
| PATCH | `/api/suppliers/:id` | Owner | Update supplier |
| DELETE | `/api/suppliers/:id` | Owner | Delete supplier |

### Customers
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/customers` | Authenticated | List customers |
| GET | `/api/customers/:id` | Authenticated | Get single customer |
| POST | `/api/customers` | Authenticated | Create customer |
| PATCH | `/api/customers/:id` | Authenticated | Update customer |
| DELETE | `/api/customers/:id` | Authenticated | Delete customer |

### Sales
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/sales` | Authenticated | List sales (paginated) |
| GET | `/api/sales/report` | Owner | Revenue totals & top products (`?startDate=&endDate=`) |
| GET | `/api/sales/:id` | Authenticated | Get single sale |
| POST | `/api/sales` | Authenticated | Record a sale (decrements stock automatically) |

## Authentication

All protected routes require a Bearer token:

```
Authorization: Bearer <your_jwt_token>
```

Obtain a token via `/api/auth/login`.

## Example: Creating a Sale

```json
POST /api/sales
{
  "items": [
    { "product": "64f...abc", "quantity": 2 }
  ],
  "paymentMethod": "cash"
}
```

Stock for each product is validated and decremented atomically within a MongoDB transaction — if any item in the sale has insufficient stock, the entire sale is rejected and no stock changes are applied.

## Error Handling

All errors return a consistent shape:

```json
{
  "success": false,
  "message": "Descriptive error message"
}
```

## Deployment

Deployed on Render: `https://<your-app>.onrender.com`

## Author

Built by Ola as a backend development capstone project.
