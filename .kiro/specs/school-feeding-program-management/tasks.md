# Implementation Plan: School Feeding Program Management System

## Overview

This implementation plan covers the complete development of a full-stack MERN application for managing school feeding programs. The system includes JWT-based authentication, role-based access control (admin, school, supplier), and comprehensive CRUD operations for students, meals, suppliers, and orders. The backend uses Express.js with MVC architecture and MongoDB with Mongoose ODM. The frontend is built with React and Vite, featuring a dashboard, data tables, forms, and reporting capabilities.

## Tasks

- [x] 1. Backend project setup and configuration
  - Initialize Node.js project with package.json
  - Install backend dependencies (express, mongoose, cors, dotenv, jsonwebtoken, bcryptjs)
  - Create directory structure: server.js, /models, /controllers, /routes, /middleware, /config
  - Set up environment variables (.env file with PORT, MONGODB_URI, JWT_SECRET)
  - Configure Express server with middleware (cors, express.json, error handler)
  - Set up MongoDB connection with Mongoose
  - _Requirements: All backend requirements_

- [ ] 2. Database models and schemas
  - [x] 2.1 Create User model with authentication fields
    - Define UserSchema with name, email, password, role fields
    - Add email uniqueness constraint and validation
    - Add password hashing pre-save hook using bcryptjs
    - Add timestamps
    - _Requirements: 1.3, 1.6, 1.7, 1.8, 17.1, 17.6_
  
  - [ ]* 2.2 Write property test for User model
    - **Property 1: Password Hashing Security**
    - **Property 2: Password Hash Uniqueness**
    - **Property 6: Email Format Validation**
    - **Property 8: Email Uniqueness Constraint**
    - **Validates: Requirements 1.3, 1.6, 1.8, 17.1, 17.6**
  
  - [x] 2.3 Create Student model with enrollment fields
    - Define StudentSchema with name, school, class, isActive, attendance fields
    - Add default values (isActive: true, attendance: 0)
    - Add validation for required fields and non-negative attendance
    - Add timestamps and index on school field
    - _Requirements: 4.1, 4.2, 4.3, 4.7, 4.8, 19.3_
  
  - [ ]* 2.4 Write property test for Student model
    - **Property 17: Student Default Values**
    - **Property 21: Student Data Model Completeness**
    - **Property 22: Attendance Non-Negativity**
    - **Validates: Requirements 4.2, 4.3, 4.7, 4.8**
  
  - [x] 2.5 Create Meal model with tracking fields
    - Define MealSchema with student reference, date, mealType, served fields
    - Add enum validation for mealType (breakfast, lunch, dinner, snack)
    - Add default values (date: Date.now, served: false)
    - Add timestamps and compound index on (student, date)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 19.2_
  
  - [ ]* 2.6 Write property test for Meal model
    - **Property 24: Meal Default Values**
    - **Property 25: Meal Type Enum Validation**
    - **Validates: Requirements 5.2, 5.3, 5.4**
  
  - [x] 2.7 Create Supplier model with contact information
    - Define SupplierSchema with name, contact (phone, email, address), itemsSupplied array
    - Add validation for required fields (name, contact.phone, contact.email)
    - Add email format validation
    - Add timestamps
    - _Requirements: 6.1, 6.2, 6.3, 6.6, 6.7_
  
  - [ ]* 2.8 Write property test for Supplier model
    - **Property 30: Supplier Required Fields Validation**
    - **Property 31: Supplier Data Model Completeness**
    - **Property 32: Supplier Multiple Items Support**
    - **Validates: Requirements 6.1, 6.2, 6.6**
  
  - [x] 2.9 Create Order model with items and status
    - Define OrderSchema with supplier reference, items array, status, deliveryDate
    - Add validation for items (name, quantity >= 1, unit required)
    - Add enum validation for status (pending, delivered)
    - Add default status: 'pending'
    - Add timestamps and index on supplier field
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.9, 19.4_
  
  - [ ]* 2.10 Write property test for Order model
    - **Property 34: Order Default Status**
    - **Property 35: Order Item Validation**
    - **Property 36: Order Quantity Positivity**
    - **Property 37: Order Status Enum Validation**
    - **Property 39: Order Items Non-Empty**
    - **Validates: Requirements 7.2, 7.3, 7.4, 7.5, 7.9**

- [ ] 3. Authentication middleware and utilities
  - [x] 3.1 Create JWT token generation and verification utilities
    - Implement generateToken(userId, role) function
    - Implement verifyToken middleware to extract and validate JWT
    - Add decoded user data to req.user
    - Handle missing, invalid, and expired tokens with 401 errors
    - _Requirements: 1.1, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 18.1, 18.2_
  
  - [ ]* 3.2 Write property test for JWT utilities
    - **Property 3: JWT Token Authentication Round-Trip**
    - **Property 4: JWT Token Expiration**
    - **Property 9: Token Verification for Protected Routes**
    - **Property 10: Invalid Token Rejection**
    - **Validates: Requirements 1.1, 1.4, 1.5, 2.1, 2.3**
  
  - [x] 3.3 Create role-based access control middleware
    - Implement checkRole(allowedRoles) middleware factory
    - Validate user role against allowed roles
    - Return 403 Forbidden if role not permitted
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  
  - [ ]* 3.4 Write property test for RBAC middleware
    - **Property 11: Admin Universal Access**
    - **Property 14: Role-Based Access Denial**
    - **Validates: Requirements 3.1, 3.5**

- [ ] 4. Authentication controller and routes
  - [x] 4.1 Implement authentication controller
    - Create login method (validate credentials, generate JWT)
    - Create register method (hash password, create user)
    - Create getCurrentUser method (return user profile without password)
    - Add error handling for invalid credentials and duplicate emails
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 11.3, 11.5, 17.1, 17.3_
  
  - [ ]* 4.2 Write property test for authentication controller
    - **Property 5: Invalid Credentials Rejection**
    - **Property 7: Password Length Enforcement**
    - **Property 44: Password Exclusion from Responses**
    - **Validates: Requirements 1.2, 1.7, 17.3**
  
  - [x] 4.3 Create authentication routes
    - POST /api/auth/login (public)
    - POST /api/auth/register (public or admin-only)
    - GET /api/auth/me (protected with verifyToken)
    - _Requirements: 1.1, 1.2_

- [ ] 5. Student controller and routes
  - [x] 5.1 Implement student controller with CRUD operations
    - Create getAllStudents (with role-based filtering)
    - Create getStudentById (with role-based access check)
    - Create createStudent (auto-assign school for school role)
    - Create updateStudent (validate required fields)
    - Create deleteStudent (admin only)
    - Add sorting by createdAt descending
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 3.2, 3.7_
  
  - [ ]* 5.2 Write property test for student controller
    - **Property 12: School User Data Isolation**
    - **Property 15: School User Student Assignment**
    - **Property 16: Student Required Fields Validation**
    - **Property 18: Student Sorting Consistency**
    - **Property 20: Student Deletion Completeness**
    - **Validates: Requirements 3.2, 3.7, 4.1, 4.4, 4.6**
  
  - [x] 5.3 Create student routes
    - GET /api/students (protected: admin, school)
    - GET /api/students/:id (protected: admin, school)
    - POST /api/students (protected: admin, school)
    - PUT /api/students/:id (protected: admin, school)
    - DELETE /api/students/:id (protected: admin only)
    - _Requirements: 4.1, 4.4, 4.5, 4.6_

- [ ] 6. Meal controller and routes
  - [x] 6.1 Implement meal controller with tracking logic
    - Create getAllMeals (with role-based filtering by student's school)
    - Create getMealById (with role-based access check)
    - Create createMeal (validate student exists, set defaults)
    - Create updateMeal (handle served status, increment attendance)
    - Create deleteMeal (admin only)
    - Create getMealsByStudent (filter by student ID)
    - Create getMealsByDateRange (filter by date range)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 3.3_
  
  - [ ]* 6.2 Write property test for meal controller
    - **Property 23: Meal Required Fields Validation**
    - **Property 26: Meal Serving Attendance Increment**
    - **Property 27: Meal Student Filtering**
    - **Property 28: Meal Date Range Filtering**
    - **Property 29: Meal Referential Integrity**
    - **Validates: Requirements 5.1, 5.5, 5.6, 5.7, 5.8**
  
  - [x] 6.3 Create meal routes
    - GET /api/meals (protected: admin, school)
    - GET /api/meals/:id (protected: admin, school)
    - POST /api/meals (protected: admin, school)
    - PUT /api/meals/:id (protected: admin, school)
    - DELETE /api/meals/:id (protected: admin)
    - GET /api/meals/student/:studentId (protected: admin, school)
    - GET /api/meals/date-range (protected: admin, school)
    - _Requirements: 5.1, 5.6, 5.7_

- [ ] 7. Supplier controller and routes
  - [x] 7.1 Implement supplier controller with CRUD operations
    - Create getAllSuppliers (accessible to admin and supplier roles)
    - Create getSupplierById
    - Create createSupplier (admin only)
    - Create updateSupplier (validate email format)
    - Create deleteSupplier (admin only)
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
  
  - [ ]* 7.2 Write unit tests for supplier controller
    - Test email validation on update
    - Test CRUD operations
    - Test role-based access
    - _Requirements: 6.3, 6.4, 6.5_
  
  - [x] 7.3 Create supplier routes
    - GET /api/suppliers (protected: admin, supplier)
    - GET /api/suppliers/:id (protected: admin, supplier)
    - POST /api/suppliers (protected: admin)
    - PUT /api/suppliers/:id (protected: admin, supplier)
    - DELETE /api/suppliers/:id (protected: admin)
    - _Requirements: 6.4, 6.5_

- [ ] 8. Order controller and routes
  - [x] 8.1 Implement order controller with supplier filtering
    - Create getAllOrders (filter by supplier for supplier role)
    - Create getOrderById (with role-based access check)
    - Create createOrder (validate supplier exists, items array)
    - Create updateOrder (admin only)
    - Create updateOrderStatus (admin and supplier can update)
    - Create deleteOrder (admin only)
    - Create getOrdersBySupplier (filter by supplier ID)
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 3.4_
  
  - [ ]* 8.2 Write property test for order controller
    - **Property 13: Supplier User Data Isolation**
    - **Property 33: Order Required Fields Validation**
    - **Property 38: Order Referential Integrity**
    - **Validates: Requirements 3.4, 7.1, 7.7, 7.8**
  
  - [x] 8.3 Create order routes
    - GET /api/orders (protected: admin, supplier)
    - GET /api/orders/:id (protected: admin, supplier)
    - POST /api/orders (protected: admin)
    - PUT /api/orders/:id (protected: admin)
    - PATCH /api/orders/:id/status (protected: admin, supplier)
    - DELETE /api/orders/:id (protected: admin)
    - GET /api/orders/supplier/:supplierId (protected: admin, supplier)
    - _Requirements: 7.1, 7.6, 7.7_

- [ ] 9. Report controller and dashboard analytics
  - [x] 9.1 Implement report controller with aggregation logic
    - Create getDashboardStats (calculate all 6 statistics with role filtering)
    - Create getMealStatistics (aggregate by type and date)
    - Create getStudentAttendance (calculate attendance rates)
    - Create getSupplierPerformance (analyze delivery completion)
    - Use Promise.all for parallel queries
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 19.6_
  
  - [ ]* 9.2 Write property test for dashboard statistics
    - **Property 40: Dashboard Statistics Accuracy**
    - **Validates: Requirements 8.1-8.6**
  
  - [x] 9.3 Create report routes
    - GET /api/reports/dashboard (protected: all authenticated users)
    - GET /api/reports/meals (protected: admin, school)
    - GET /api/reports/attendance (protected: admin, school)
    - GET /api/reports/suppliers (protected: admin)
    - _Requirements: 8.1, 9.1, 9.2, 9.3_

- [ ] 10. Error handling and validation middleware
  - [x] 10.1 Create centralized error handling middleware
    - Handle 404 Not Found errors
    - Handle 400 Bad Request with validation details
    - Handle 401 Unauthorized errors
    - Handle 403 Forbidden errors
    - Handle 409 Conflict errors (duplicate email)
    - Handle 500 Internal Server errors
    - Log errors server-side without exposing stack traces
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8_
  
  - [ ] 10.2 Create input validation utilities
    - Implement validateEmail function with regex
    - Implement validateObjectId function
    - Implement string trimming utility
    - Add validation for enum fields (role, mealType, status)
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.6_
  
  - [ ]* 10.3 Write property test for validation utilities
    - **Property 41: ObjectId Format Validation**
    - **Property 42: String Whitespace Trimming**
    - **Property 43: Validation Error Response Format**
    - **Validates: Requirements 10.3, 10.4, 10.8**

- [ ] 11. Checkpoint - Backend API complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Frontend project setup and configuration
  - Initialize React project with Vite
  - Install frontend dependencies (react, react-dom, react-router-dom, axios)
  - Create directory structure: /src/components, /src/pages, /src/services, /src/utils
  - Set up environment variables (.env with VITE_API_URL)
  - Configure Vite for development and production builds
  - _Requirements: All frontend requirements_

- [ ] 13. API service layer with axios
  - [x] 13.1 Create ApiService class with interceptors
    - Set up axios instance with base URL
    - Add request interceptor to attach JWT token from localStorage
    - Add response interceptor to handle 401 errors (redirect to login)
    - Implement error handling for network failures
    - _Requirements: 13.7, 13.8, 18.3, 18.4, 18.5_
  
  - [x] 13.2 Implement authentication API methods
    - login(credentials) - POST /api/auth/login
    - register(userData) - POST /api/auth/register
    - getCurrentUser() - GET /api/auth/me
    - Store token in localStorage on successful login
    - _Requirements: 1.1, 1.2, 13.7_
  
  - [x] 13.3 Implement student API methods
    - getStudents() - GET /api/students
    - getStudent(id) - GET /api/students/:id
    - createStudent(data) - POST /api/students
    - updateStudent(id, data) - PUT /api/students/:id
    - deleteStudent(id) - DELETE /api/students/:id
    - _Requirements: 4.1, 4.4, 4.5, 4.6_
  
  - [x] 13.4 Implement meal API methods
    - getMeals() - GET /api/meals
    - createMeal(data) - POST /api/meals
    - updateMeal(id, data) - PUT /api/meals/:id
    - getMealsByStudent(studentId) - GET /api/meals/student/:studentId
    - _Requirements: 5.1, 5.6_
  
  - [x] 13.5 Implement supplier API methods
    - getSuppliers() - GET /api/suppliers
    - createSupplier(data) - POST /api/suppliers
    - updateSupplier(id, data) - PUT /api/suppliers/:id
    - deleteSupplier(id) - DELETE /api/suppliers/:id
    - _Requirements: 6.1, 6.4, 6.5_
  
  - [x] 13.6 Implement order API methods
    - getOrders() - GET /api/orders
    - createOrder(data) - POST /api/orders
    - updateOrderStatus(id, status) - PATCH /api/orders/:id/status
    - _Requirements: 7.1, 7.6_
  
  - [x] 13.7 Implement report API methods
    - getDashboardStats() - GET /api/reports/dashboard
    - getMealStatistics(dateRange) - GET /api/reports/meals
    - getStudentAttendance() - GET /api/reports/attendance
    - _Requirements: 8.1, 9.1, 9.2_

- [ ] 14. Authentication pages and routing
  - [x] 14.1 Create Login page component
    - Build login form with email and password fields
    - Add client-side validation for required fields
    - Call apiService.login() on submit
    - Store token and redirect to dashboard on success
    - Display error messages on failure
    - _Requirements: 1.1, 1.2, 16.1, 16.2, 16.3, 16.5_
  
  - [x] 14.2 Create Register page component (optional)
    - Build registration form with name, email, password, role fields
    - Add client-side validation
    - Call apiService.register() on submit
    - _Requirements: 1.3, 1.6, 1.7, 16.1, 16.2_
  
  - [x] 14.3 Set up React Router with protected routes
    - Configure BrowserRouter with routes
    - Create ProtectedRoute component that checks for token
    - Redirect to login if not authenticated
    - _Requirements: 14.1, 14.2, 14.4, 14.7_

- [ ] 15. Layout components (Sidebar and Navbar)
  - [x] 15.1 Create Sidebar component with navigation
    - Display navigation links based on user role
    - Highlight active route
    - Include logout button
    - _Requirements: 14.1, 14.2, 14.3, 14.5, 14.6_
  
  - [x] 15.2 Create Navbar component
    - Display user name and role
    - Provide logout functionality (clear token, redirect to login)
    - _Requirements: 14.6, 14.7_

- [ ] 16. Dashboard page with statistics
  - [x] 16.1 Create Dashboard page component
    - Fetch dashboard statistics on mount using apiService
    - Display loading indicator while fetching
    - Display 6 key metrics (total students, active students, total meals, meals today, pending orders, total suppliers)
    - Handle errors and display error messages
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 13.1, 13.2, 13.3_
  
  - [ ]* 16.2 Add charts for data visualization (optional)
    - Install chart.js and react-chartjs-2
    - Create bar chart for meal statistics
    - Create pie chart for order status distribution
    - _Requirements: 9.1, 9.6_

- [ ] 17. Students page with CRUD operations
  - [x] 17.1 Create StudentsPage component
    - Fetch students list on mount
    - Display students in table format (name, school, class, status)
    - Add "Create Student" button to open form
    - Add edit and delete action buttons per row
    - Handle loading and error states
    - _Requirements: 4.4, 13.1, 13.2, 13.3, 15.1, 15.2, 15.4, 15.5_
  
  - [x] 17.2 Create StudentForm component
    - Build form with name, school, class, isActive fields
    - Add client-side validation for required fields
    - Support both create and edit modes
    - Call apiService.createStudent() or updateStudent()
    - Close form and refresh list on success
    - Display validation errors
    - _Requirements: 4.1, 4.5, 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7_
  
  - [ ]* 17.3 Write unit tests for StudentsPage
    - Test component rendering
    - Test CRUD operations
    - Test error handling
    - _Requirements: 13.1, 13.2, 13.3_

- [ ] 18. Meals page with tracking functionality
  - [x] 18.1 Create MealsPage component
    - Fetch meals list on mount
    - Display meals in table format (student name, date, meal type, served status)
    - Add "Record Meal" button to open form
    - Add toggle for served status
    - _Requirements: 5.1, 13.1, 13.2, 15.1_
  
  - [x] 18.2 Create MealForm component
    - Build form with student dropdown, date, meal type, served checkbox
    - Fetch students list for dropdown
    - Add validation for required fields
    - Call apiService.createMeal()
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 16.1, 16.2, 16.3_

- [ ] 19. Suppliers page with directory management
  - [x] 19.1 Create SuppliersPage component
    - Fetch suppliers list on mount
    - Display suppliers in table format (name, phone, email, items supplied)
    - Add "Create Supplier" button
    - Add edit and delete action buttons
    - _Requirements: 6.4, 13.1, 13.2, 15.2, 15.4_
  
  - [x] 19.2 Create SupplierForm component
    - Build form with name, phone, email, address, itemsSupplied fields
    - Add validation for required fields and email format
    - Support adding multiple items to itemsSupplied array
    - Call apiService.createSupplier() or updateSupplier()
    - _Requirements: 6.1, 6.3, 16.1, 16.2, 16.3_

- [ ] 20. Orders page with status tracking
  - [x] 20.1 Create OrdersPage component
    - Fetch orders list on mount
    - Display orders in table format (supplier name, items, status, delivery date)
    - Add "Create Order" button (admin only)
    - Add status update dropdown (admin and supplier)
    - _Requirements: 7.1, 7.6, 13.1, 13.2, 15.3_
  
  - [x] 20.2 Create OrderForm component
    - Build form with supplier dropdown, items array, delivery date
    - Allow adding/removing items dynamically
    - Each item has name, quantity, unit fields
    - Validate quantity > 0 and at least one item
    - Call apiService.createOrder()
    - _Requirements: 7.1, 7.3, 7.4, 7.9, 16.1, 16.2, 16.3_

- [ ] 21. Reports page with analytics
  - [x] 21.1 Create ReportsPage component
    - Add date range picker for filtering
    - Fetch meal statistics using apiService
    - Display meal statistics by type and date
    - Fetch and display student attendance report
    - Fetch and display supplier performance (admin only)
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_
  
  - [ ]* 21.2 Add data visualization for reports (optional)
    - Create charts for meal statistics over time
    - Create attendance rate visualization
    - Create supplier performance comparison
    - _Requirements: 9.6_

- [ ] 22. State management and error handling
  - [ ] 22.1 Implement consistent state management pattern
    - Use useState for component state
    - Use useEffect for data fetching
    - Implement loading states for all async operations
    - Implement error states with user-friendly messages
    - _Requirements: 13.1, 13.2, 13.3_
  
  - [ ] 22.2 Implement data refresh after mutations
    - Refresh list after create operations
    - Remove item from list after delete
    - Update item in list after edit
    - _Requirements: 13.4, 13.5, 13.6_

- [ ] 23. Styling and UI polish
  - [x] 23.1 Add basic CSS styling or Tailwind CSS
    - Style layout components (Sidebar, Navbar)
    - Style forms with consistent input styling
    - Style tables with hover effects and borders
    - Add responsive design for mobile devices
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 16.1_
  
  - [x] 23.2 Add loading indicators and empty states
    - Create Loading component with spinner
    - Create EmptyState component for empty tables
    - Display appropriate messages when no data
    - _Requirements: 13.1, 13.2, 15.5_

- [ ] 24. Checkpoint - Frontend complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 25. Integration and end-to-end testing
  - [ ]* 25.1 Write integration tests for complete workflows
    - Test authentication flow (register → login → access protected route)
    - Test student CRUD workflow
    - Test meal tracking with attendance increment
    - Test order management flow
    - _Requirements: All requirements_
  
  - [ ]* 25.2 Test role-based access control scenarios
    - Test school user can only see their school's data
    - Test supplier user can only see their orders
    - Test admin can access all resources
    - Test 403 errors for unauthorized access
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 26. Security hardening and production preparation
  - [ ] 26.1 Review and enhance security measures
    - Verify JWT secret is in environment variable
    - Configure CORS for production origins
    - Add rate limiting to authentication endpoints
    - Verify password hashing with bcrypt salt rounds = 10
    - Ensure HTTPS is used in production
    - _Requirements: 17.1, 20.1, 20.2, 20.5, 20.6, 20.7_
  
  - [ ] 26.2 Optimize database queries and indexing
    - Verify indexes on User.email, Student.school, Meal(student, date), Order.supplier
    - Use lean() for read-only queries
    - Implement pagination for large datasets
    - _Requirements: 19.1, 19.2, 19.3, 19.4, 19.5_
  
  - [ ] 26.3 Add production environment configuration
    - Create production .env template
    - Configure MongoDB connection with retry logic
    - Set up error logging (consider using winston or similar)
    - Configure build scripts for frontend and backend
    - _Requirements: 11.7, 20.6_

- [ ] 27. Documentation and deployment preparation
  - [x] 27.1 Create README with setup instructions
    - Document environment variables required
    - Document installation steps (npm install)
    - Document how to run development servers
    - Document API endpoints and authentication
    - _Requirements: All requirements_
  
  - [ ] 27.2 Create API documentation
    - Document all API routes with request/response examples
    - Document authentication flow
    - Document role-based access rules
    - _Requirements: All requirements_

- [ ] 28. Final checkpoint - System complete
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP delivery
- Each task references specific requirements for traceability
- Property-based tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- Checkpoints ensure incremental validation at major milestones
- Backend should be completed and tested before starting frontend development
- The system uses JWT tokens with 24-hour expiration for authentication
- Role-based access control is enforced at both middleware and controller levels
- All passwords are hashed using bcryptjs before storage
- Database indexes are critical for performance with role-based filtering
