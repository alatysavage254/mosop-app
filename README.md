# School Feeding Program Management System

A full-stack MERN application for managing school meal programs with role-based access control.

## Features

- **Authentication**: JWT-based authentication with role-based access control
- **User Roles**: Admin, School, and Supplier with different permissions
- **Student Management**: Track student enrollment and attendance
- **Meal Tracking**: Record meals served with automatic attendance updates
- **Supplier Management**: Maintain supplier directory and contact information
- **Order Management**: Create and track supply orders with status updates
- **Dashboard Analytics**: Real-time statistics and reporting
- **Reports**: Meal statistics, attendance reports, and supplier performance

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Vite for build tooling

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- pnpm (recommended) or npm

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd school-feeding-program
```

### 2. Backend Setup

```bash
cd backend
pnpm install

# Create .env file
cp .env.example .env
```

Edit `.env` and configure:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school-feeding
JWT_SECRET=your-secret-key-change-this-in-production
```

### 3. Frontend Setup

```bash
cd frontend
pnpm install

# Create .env file
cp .env.example .env
```

Edit `.env` and configure:
```
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Start MongoDB

```bash
# If using local MongoDB
mongod
```

### Start Backend Server

```bash
cd backend
pnpm dev
```

Backend will run on http://localhost:5000

### Start Frontend Development Server

```bash
cd frontend
pnpm dev
```

Frontend will run on http://localhost:3000

## Default User Accounts

After starting the application, register a new user with one of these roles:
- **admin**: Full system access
- **school**: Manage students and meals for their school
- **supplier**: View and update orders

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Students
- `GET /api/students` - Get all students (admin, school)
- `GET /api/students/:id` - Get student by ID (admin, school)
- `POST /api/students` - Create student (admin, school)
- `PUT /api/students/:id` - Update student (admin, school)
- `DELETE /api/students/:id` - Delete student (admin only)

### Meals
- `GET /api/meals` - Get all meals (admin, school)
- `POST /api/meals` - Create meal (admin, school)
- `PUT /api/meals/:id` - Update meal (admin, school)
- `GET /api/meals/student/:studentId` - Get meals by student (admin, school)

### Suppliers
- `GET /api/suppliers` - Get all suppliers (admin, supplier)
- `POST /api/suppliers` - Create supplier (admin only)
- `PUT /api/suppliers/:id` - Update supplier (admin, supplier)
- `DELETE /api/suppliers/:id` - Delete supplier (admin only)

### Orders
- `GET /api/orders` - Get all orders (admin, supplier)
- `POST /api/orders` - Create order (admin only)
- `PATCH /api/orders/:id/status` - Update order status (admin, supplier)

### Reports
- `GET /api/reports/dashboard` - Get dashboard statistics (all authenticated users)
- `GET /api/reports/meals` - Get meal statistics (admin, school)
- `GET /api/reports/attendance` - Get attendance report (admin, school)
- `GET /api/reports/suppliers` - Get supplier performance (admin only)

## Project Structure

```
school-feeding-program/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── mealController.js
│   │   ├── supplierController.js
│   │   ├── orderController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Meal.js
│   │   ├── Supplier.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── mealRoutes.js
│   │   ├── supplierRoutes.js
│   │   ├── orderRoutes.js
│   │   └── reportRoutes.js
│   ├── utils/
│   │   └── validation.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Loading.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Meals.jsx
│   │   │   ├── Suppliers.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── Reports.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Security Features

- Password hashing with bcryptjs (10 salt rounds)
- JWT token authentication with 24-hour expiration
- Role-based access control (RBAC)
- Data isolation for school users
- Input validation and sanitization
- CORS configuration
- Error handling without exposing sensitive information

## Development

### Backend Development
```bash
cd backend
pnpm dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
pnpm dev  # Vite dev server with HMR
```

## Production Build

### Backend
```bash
cd backend
pnpm start
```

### Frontend
```bash
cd frontend
pnpm build
pnpm preview
```

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
