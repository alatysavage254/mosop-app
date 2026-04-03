# Design Document: School Feeding Program Management System

## Overview

The School Feeding Program Management System is a full-stack MERN application designed to streamline the management of school meal programs. The system provides role-based access control for three user types: Administrators (full system control), Schools (student and meal management), and Suppliers (delivery management). The application features a React-based frontend with Vite, an Express.js RESTful API backend, and MongoDB database with Mongoose ODM. The system handles student enrollment, meal tracking, supplier management, order processing, and comprehensive reporting with data visualization.

## Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        A[React + Vite Frontend]
        A1[Dashboard]
        A2[Students Page]
        A3[Suppliers Page]
        A4[Reports Page]
        A5[Auth Pages]
    end
    
    subgraph "API Layer"
        B[Express.js Server]
        B1[Auth Middleware]
        B2[Error Handler]
        B3[Controllers]
        B4[Routes]
    end
    
    subgraph "Data Layer"
        C[MongoDB Database]
        C1[User Collection]
        C2[Student Collection]
        C3[Meal Collection]
        C4[Supplier Collection]
        C5[Order Collection]
    end
    
    A -->|HTTP/REST| B
    B1 -->|JWT Validation| B3
    B3 -->|Mongoose| C
    B4 --> B3
    B2 -->|Error Response| A
```

## Main System Workflow

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant F as React Frontend
    participant A as Express API
    participant M as Auth Middleware
    participant D as MongoDB
    
    U->>F: Login Request
    F->>A: POST /api/auth/login
    A->>D: Validate Credentials
    D-->>A: User Data
    A-->>F: JWT Token
    F->>F: Store Token (localStorage)
    
    U->>F: Access Protected Resource
    F->>A: GET /api/students (with JWT)
    A->>M: Validate Token
    M->>M: Verify JWT & Role
    M-->>A: Authorized
    A->>D: Query Students
    D-->>A: Student Data
    A-->>F: JSON Response
    F-->>U: Render Data
```

## Components and Interfaces

### Backend Components

#### 1. Authentication Controller

**Purpose**: Handles user authentication and JWT token generation

**Interface**:
```javascript
class AuthController {
  async login(req, res, next)
  async register(req, res, next)
  async getCurrentUser(req, res, next)
}
```

**Responsibilities**:
- Validate user credentials
- Generate JWT tokens with role information
- Hash passwords using bcryptjs
- Return user profile data

#### 2. Student Controller

**Purpose**: Manages CRUD operations for student records

**Interface**:
```javascript
class StudentController {
  async getAllStudents(req, res, next)
  async getStudentById(req, res, next)
  async createStudent(req, res, next)
  async updateStudent(req, res, next)
  async deleteStudent(req, res, next)
  async getStudentsBySchool(req, res, next)
}
```

**Responsibilities**:
- Create, read, update, delete student records
- Filter students by school (for school role)
- Validate student data before persistence
- Handle attendance tracking

#### 3. Meal Controller

**Purpose**: Manages meal tracking and serving records

**Interface**:
```javascript
class MealController {
  async getAllMeals(req, res, next)
  async getMealById(req, res, next)
  async createMeal(req, res, next)
  async updateMeal(req, res, next)
  async deleteMeal(req, res, next)
  async getMealsByStudent(req, res, next)
  async getMealsByDateRange(req, res, next)
}
```

**Responsibilities**:
- Track meal serving records
- Link meals to students
- Filter by date ranges for reporting
- Mark meals as served/not served

#### 4. Supplier Controller

**Purpose**: Manages supplier information and relationships

**Interface**:
```javascript
class SupplierController {
  async getAllSuppliers(req, res, next)
  async getSupplierById(req, res, next)
  async createSupplier(req, res, next)
  async updateSupplier(req, res, next)
  async deleteSupplier(req, res, next)
}
```

**Responsibilities**:
- Manage supplier directory
- Track items supplied by each supplier
- Maintain contact information
- Support supplier role access

#### 5. Order Controller

**Purpose**: Manages supply orders and delivery tracking

**Interface**:
```javascript
class OrderController {
  async getAllOrders(req, res, next)
  async getOrderById(req, res, next)
  async createOrder(req, res, next)
  async updateOrder(req, res, next)
  async deleteOrder(req, res, next)
  async updateOrderStatus(req, res, next)
  async getOrdersBySupplier(req, res, next)
}
```

**Responsibilities**:
- Create and track supply orders
- Update order status (pending/delivered)
- Link orders to suppliers
- Filter orders by supplier for supplier role

#### 6. Report Controller

**Purpose**: Generates analytics and reporting data

**Interface**:
```javascript
class ReportController {
  async getDashboardStats(req, res, next)
  async getMealStatistics(req, res, next)
  async getStudentAttendance(req, res, next)
  async getSupplierPerformance(req, res, next)
}
```

**Responsibilities**:
- Aggregate data for dashboard
- Generate meal serving statistics
- Calculate attendance rates
- Analyze supplier delivery performance

### Frontend Components

#### 1. Sidebar Component

**Purpose**: Navigation menu for the application

**Interface**:
```javascript
function Sidebar({ userRole }) {
  // Returns JSX for sidebar navigation
}
```

**Responsibilities**:
- Display navigation links based on user role
- Highlight active route
- Provide logout functionality


#### 2. Navbar Component

**Purpose**: Top navigation bar with user information

**Interface**:
```javascript
function Navbar({ user }) {
  // Returns JSX for navbar
}
```

**Responsibilities**:
- Display user name and role
- Show notifications (optional)
- Provide quick access to profile

#### 3. Dashboard Page

**Purpose**: Main landing page with overview statistics

**Interface**:
```javascript
function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // Fetch dashboard data
  }, [])
  
  // Returns JSX with charts and statistics
}
```

**Responsibilities**:
- Display key metrics (total students, meals served, active orders)
- Show charts for data visualization
- Provide quick links to main features

#### 4. Students Page

**Purpose**: Manage student records

**Interface**:
```javascript
function StudentsPage() {
  const [students, setStudents] = useState([])
  const [showForm, setShowForm] = useState(false)
  
  const handleCreate = async (studentData) => {}
  const handleUpdate = async (id, studentData) => {}
  const handleDelete = async (id) => {}
  
  // Returns JSX with table and form
}
```

**Responsibilities**:
- Display student list in table format
- Provide CRUD forms for student management
- Filter students by school (for school role)
- Show student attendance status

#### 5. Suppliers Page

**Purpose**: Manage supplier information

**Interface**:
```javascript
function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([])
  const [showForm, setShowForm] = useState(false)
  
  const handleCreate = async (supplierData) => {}
  const handleUpdate = async (id, supplierData) => {}
  const handleDelete = async (id) => {}
  
  // Returns JSX with table and form
}
```

**Responsibilities**:
- Display supplier directory
- Manage supplier CRUD operations
- Show items supplied by each supplier
- Display contact information

#### 6. Reports Page

**Purpose**: Display analytics and reports

**Interface**:
```javascript
function ReportsPage() {
  const [reportData, setReportData] = useState(null)
  const [dateRange, setDateRange] = useState({ start: null, end: null })
  
  const generateReport = async () => {}
  
  // Returns JSX with charts and tables
}
```

**Responsibilities**:
- Display meal statistics
- Show attendance reports
- Visualize supplier performance
- Allow date range filtering

#### 7. API Service Layer

**Purpose**: Centralized API communication

**Interface**:
```javascript
class ApiService {
  constructor(baseURL) {
    this.client = axios.create({ baseURL })
    this.setupInterceptors()
  }
  
  setupInterceptors() {
    // Add JWT token to requests
    // Handle 401 errors
  }
  
  // Auth
  async login(credentials) {}
  async register(userData) {}
  
  // Students
  async getStudents() {}
  async getStudent(id) {}
  async createStudent(data) {}
  async updateStudent(id, data) {}
  async deleteStudent(id) {}
  
  // Meals
  async getMeals() {}
  async createMeal(data) {}
  async updateMeal(id, data) {}
  
  // Suppliers
  async getSuppliers() {}
  async createSupplier(data) {}
  async updateSupplier(id, data) {}
  async deleteSupplier(id) {}
  
  // Orders
  async getOrders() {}
  async createOrder(data) {}
  async updateOrderStatus(id, status) {}
  
  // Reports
  async getDashboardStats() {}
  async getMealStatistics(dateRange) {}
}
```

**Responsibilities**:
- Centralize all API calls
- Attach JWT tokens to requests
- Handle authentication errors
- Provide consistent error handling

## Data Models

### User Model

```javascript
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'school', 'supplier'],
    required: true
  }
}, { timestamps: true })
```

**Validation Rules**:
- Email must be unique and valid format
- Password must be at least 6 characters
- Role must be one of: admin, school, supplier
- Name and email are required fields
- Password must be hashed before storage using bcryptjs

### Student Model

```javascript
const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  school: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  attendance: {
    type: Number,
    default: 0,
    min: 0
  }
}, { timestamps: true })
```

**Validation Rules**:
- Name, school, and class are required
- isActive defaults to true
- Attendance must be non-negative number
- School field used for filtering by school role users

### Meal Model

```javascript
const MealSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack'],
    required: true
  },
  served: {
    type: Boolean,
    default: false
  }
}, { timestamps: true })
```

**Validation Rules**:
- Student reference is required
- Date defaults to current date
- mealType must be one of: breakfast, lunch, dinner, snack
- served defaults to false
- Student must exist in database (referential integrity)

### Supplier Model

```javascript
const SupplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  contact: {
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    address: {
      type: String
    }
  },
  itemsSupplied: [{
    type: String,
    trim: true
  }]
}, { timestamps: true })
```

**Validation Rules**:
- Name is required
- Contact phone and email are required
- itemsSupplied is an array of strings
- Email should be valid format

### Order Model

```javascript
const OrderSchema = new mongoose.Schema({
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true
  },
  items: [{
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unit: {
      type: String,
      required: true
    }
  }],
  status: {
    type: String,
    enum: ['pending', 'delivered'],
    default: 'pending'
  },
  deliveryDate: {
    type: Date,
    required: true
  }
}, { timestamps: true })
```

**Validation Rules**:
- Supplier reference is required
- Items array must have at least one item
- Each item must have name, quantity (min 1), and unit
- Status must be 'pending' or 'delivered'
- deliveryDate is required
- Supplier must exist in database (referential integrity)

## Algorithmic Pseudocode

### Authentication Algorithm

```javascript
/**
 * Authenticates user and generates JWT token
 * 
 * @precondition credentials.email is valid email format
 * @precondition credentials.password is non-empty string
 * @postcondition Returns JWT token if authentication successful
 * @postcondition Returns error if credentials invalid
 * @postcondition Password is never returned in response
 */
async function authenticateUser(credentials) {
  // Step 1: Find user by email
  const user = await User.findOne({ email: credentials.email })
  
  // Step 2: Validate user exists
  if (!user) {
    throw new Error('Invalid credentials')
  }
  
  // Step 3: Compare password with hash
  const isPasswordValid = await bcrypt.compare(
    credentials.password,
    user.password
  )
  
  // Step 4: Validate password
  if (!isPasswordValid) {
    throw new Error('Invalid credentials')
  }
  
  // Step 5: Generate JWT token
  const token = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  )
  
  // Step 6: Return token and user data (without password)
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  }
}
```

**Preconditions**:
- credentials.email is valid email format
- credentials.password is non-empty string
- JWT_SECRET environment variable is set

**Postconditions**:
- Returns JWT token if authentication successful
- Returns error if credentials invalid
- Password is never returned in response
- Token expires in 24 hours

### JWT Verification Middleware

```javascript
/**
 * Verifies JWT token and attaches user to request
 * 
 * @precondition req.headers.authorization contains Bearer token
 * @postcondition req.user contains decoded user data if valid
 * @postcondition Returns 401 error if token invalid or missing
 */
async function verifyToken(req, res, next) {
  // Step 1: Extract token from header
  const authHeader = req.headers.authorization
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }
  
  const token = authHeader.substring(7) // Remove 'Bearer ' prefix
  
  // Step 2: Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    // Step 3: Attach user to request
    req.user = decoded
    
    // Step 4: Continue to next middleware
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
```

**Preconditions**:
- req.headers.authorization exists
- Token format is "Bearer <token>"
- JWT_SECRET environment variable is set

**Postconditions**:
- req.user contains decoded user data if valid
- Returns 401 error if token invalid or missing
- Calls next() if token is valid


### Role-Based Access Control

```javascript
/**
 * Checks if user has required role
 * 
 * @precondition req.user exists (set by verifyToken middleware)
 * @precondition allowedRoles is array of valid role strings
 * @postcondition Returns 403 if user role not in allowedRoles
 * @postcondition Calls next() if user has required role
 */
function checkRole(allowedRoles) {
  return (req, res, next) => {
    // Step 1: Validate user exists on request
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' })
    }
    
    // Step 2: Check if user role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: Insufficient permissions' })
    }
    
    // Step 3: User has required role, continue
    next()
  }
}
```

**Preconditions**:
- req.user exists (set by verifyToken middleware)
- allowedRoles is array of valid role strings
- req.user.role is one of: 'admin', 'school', 'supplier'

**Postconditions**:
- Returns 403 if user role not in allowedRoles
- Calls next() if user has required role
- Does not modify request or response objects

### Student CRUD Operations

```javascript
/**
 * Creates a new student record
 * 
 * @precondition studentData contains required fields (name, school, class)
 * @precondition User is authenticated (admin or school role)
 * @postcondition Student is saved to database
 * @postcondition Returns created student with _id
 */
async function createStudent(studentData, userRole, userSchool) {
  // Step 1: Validate required fields
  if (!studentData.name || !studentData.school || !studentData.class) {
    throw new Error('Missing required fields')
  }
  
  // Step 2: If user is school role, enforce school restriction
  if (userRole === 'school') {
    studentData.school = userSchool // Force school to user's school
  }
  
  // Step 3: Create student document
  const student = new Student({
    name: studentData.name,
    school: studentData.school,
    class: studentData.class,
    isActive: studentData.isActive !== undefined ? studentData.isActive : true,
    attendance: 0
  })
  
  // Step 4: Save to database
  await student.save()
  
  // Step 5: Return created student
  return student
}
```

**Preconditions**:
- studentData contains required fields (name, school, class)
- User is authenticated (admin or school role)
- studentData.name, school, class are non-empty strings

**Postconditions**:
- Student is saved to database with unique _id
- Returns created student object
- If school role, student.school matches user's school
- attendance defaults to 0, isActive defaults to true

```javascript
/**
 * Retrieves students with role-based filtering
 * 
 * @precondition User is authenticated
 * @postcondition Returns all students if admin
 * @postcondition Returns only user's school students if school role
 * @postcondition Returns empty array if no students found
 */
async function getStudents(userRole, userSchool) {
  let query = {}
  
  // Step 1: Apply role-based filtering
  if (userRole === 'school') {
    query.school = userSchool
  }
  // Admin sees all students (no filter)
  
  // Step 2: Query database
  const students = await Student.find(query).sort({ createdAt: -1 })
  
  // Step 3: Return results
  return students
}
```

**Preconditions**:
- User is authenticated
- userRole is one of: 'admin', 'school', 'supplier'

**Postconditions**:
- Returns all students if admin
- Returns only user's school students if school role
- Returns empty array if no students found
- Results sorted by creation date (newest first)

### Meal Tracking Algorithm

```javascript
/**
 * Records a meal serving for a student
 * 
 * @precondition studentId is valid ObjectId
 * @precondition mealType is one of: breakfast, lunch, dinner, snack
 * @precondition Student exists in database
 * @postcondition Meal record is created
 * @postcondition Student attendance is incremented if served is true
 */
async function recordMeal(mealData) {
  // Step 1: Validate student exists
  const student = await Student.findById(mealData.studentId)
  
  if (!student) {
    throw new Error('Student not found')
  }
  
  // Step 2: Create meal record
  const meal = new Meal({
    student: mealData.studentId,
    date: mealData.date || new Date(),
    mealType: mealData.mealType,
    served: mealData.served || false
  })
  
  // Step 3: Save meal
  await meal.save()
  
  // Step 4: Update student attendance if meal was served
  if (meal.served) {
    student.attendance += 1
    await student.save()
  }
  
  // Step 5: Return meal with populated student
  return await meal.populate('student')
}
```

**Preconditions**:
- mealData.studentId is valid ObjectId
- mealData.mealType is one of: breakfast, lunch, dinner, snack
- Student with mealData.studentId exists in database

**Postconditions**:
- Meal record is created and saved
- Student attendance is incremented if served is true
- Returns meal object with populated student data
- date defaults to current date if not provided

### Dashboard Statistics Algorithm

```javascript
/**
 * Calculates dashboard statistics
 * 
 * @precondition User is authenticated
 * @postcondition Returns aggregated statistics
 * @postcondition Statistics filtered by role (school sees only their data)
 */
async function getDashboardStats(userRole, userSchool) {
  let studentQuery = {}
  let mealQuery = {}
  
  // Step 1: Apply role-based filtering
  if (userRole === 'school') {
    studentQuery.school = userSchool
    
    // Get student IDs for this school
    const schoolStudents = await Student.find(studentQuery).select('_id')
    const studentIds = schoolStudents.map(s => s._id)
    
    mealQuery.student = { $in: studentIds }
  }
  
  // Step 2: Calculate statistics in parallel
  const [
    totalStudents,
    activeStudents,
    totalMeals,
    mealsServedToday,
    pendingOrders,
    totalSuppliers
  ] = await Promise.all([
    Student.countDocuments(studentQuery),
    Student.countDocuments({ ...studentQuery, isActive: true }),
    Meal.countDocuments(mealQuery),
    Meal.countDocuments({
      ...mealQuery,
      date: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
        $lt: new Date(new Date().setHours(23, 59, 59, 999))
      },
      served: true
    }),
    Order.countDocuments({ status: 'pending' }),
    Supplier.countDocuments({})
  ])
  
  // Step 3: Return aggregated stats
  return {
    totalStudents,
    activeStudents,
    totalMeals,
    mealsServedToday,
    pendingOrders,
    totalSuppliers
  }
}
```

**Preconditions**:
- User is authenticated
- userRole is one of: 'admin', 'school', 'supplier'
- Database collections exist

**Postconditions**:
- Returns object with 6 statistical values
- School role sees only their school's data
- Admin sees all data
- All counts are non-negative integers
- Queries execute in parallel for performance

**Loop Invariants**: N/A (uses Promise.all for parallel execution)

## Key Functions with Formal Specifications

### Function: hashPassword()

```javascript
async function hashPassword(plainPassword)
```

**Preconditions:**
- plainPassword is non-empty string
- plainPassword length >= 6 characters
- bcryptjs library is available

**Postconditions:**
- Returns hashed password string
- Hash is different from plainPassword
- Hash can be verified with bcrypt.compare()
- Original password cannot be recovered from hash

**Loop Invariants:** N/A

### Function: validateEmail()

```javascript
function validateEmail(email)
```

**Preconditions:**
- email is a string

**Postconditions:**
- Returns boolean value
- true if email matches valid email regex pattern
- false otherwise
- No side effects

**Loop Invariants:** N/A

### Function: filterByRole()

```javascript
function filterByRole(data, userRole, userSchool)
```

**Preconditions:**
- data is array of objects with school property
- userRole is one of: 'admin', 'school', 'supplier'
- userSchool is string (required if userRole is 'school')

**Postconditions:**
- Returns filtered array
- If admin: returns all data unchanged
- If school: returns only items where item.school === userSchool
- If supplier: returns empty array (suppliers don't access student data)
- Original data array is not mutated

**Loop Invariants:**
- For filtering loop: All previously processed items match filter criteria


### Function: validateOrderItems()

```javascript
function validateOrderItems(items)
```

**Preconditions:**
- items is an array
- Each item has name, quantity, and unit properties

**Postconditions:**
- Returns boolean value
- true if all items have required fields and quantity > 0
- false if any item is invalid
- No side effects on items array

**Loop Invariants:**
- All previously validated items are valid when loop continues

## API Routes Specification

### Authentication Routes

```javascript
// POST /api/auth/login
// Public route
router.post('/api/auth/login', authController.login)

// POST /api/auth/register
// Public route (or admin-only in production)
router.post('/api/auth/register', authController.register)

// GET /api/auth/me
// Protected route
router.get('/api/auth/me', verifyToken, authController.getCurrentUser)
```

### Student Routes

```javascript
// GET /api/students
// Protected: admin, school
router.get('/api/students', verifyToken, checkRole(['admin', 'school']), studentController.getAllStudents)

// GET /api/students/:id
// Protected: admin, school
router.get('/api/students/:id', verifyToken, checkRole(['admin', 'school']), studentController.getStudentById)

// POST /api/students
// Protected: admin, school
router.post('/api/students', verifyToken, checkRole(['admin', 'school']), studentController.createStudent)

// PUT /api/students/:id
// Protected: admin, school
router.put('/api/students/:id', verifyToken, checkRole(['admin', 'school']), studentController.updateStudent)

// DELETE /api/students/:id
// Protected: admin
router.delete('/api/students/:id', verifyToken, checkRole(['admin']), studentController.deleteStudent)
```

### Meal Routes

```javascript
// GET /api/meals
// Protected: admin, school
router.get('/api/meals', verifyToken, checkRole(['admin', 'school']), mealController.getAllMeals)

// GET /api/meals/:id
// Protected: admin, school
router.get('/api/meals/:id', verifyToken, checkRole(['admin', 'school']), mealController.getMealById)

// POST /api/meals
// Protected: admin, school
router.post('/api/meals', verifyToken, checkRole(['admin', 'school']), mealController.createMeal)

// PUT /api/meals/:id
// Protected: admin, school
router.put('/api/meals/:id', verifyToken, checkRole(['admin', 'school']), mealController.updateMeal)

// DELETE /api/meals/:id
// Protected: admin
router.delete('/api/meals/:id', verifyToken, checkRole(['admin']), mealController.deleteMeal)

// GET /api/meals/student/:studentId
// Protected: admin, school
router.get('/api/meals/student/:studentId', verifyToken, checkRole(['admin', 'school']), mealController.getMealsByStudent)
```


### Supplier Routes

```javascript
// GET /api/suppliers
// Protected: admin, supplier
router.get('/api/suppliers', verifyToken, checkRole(['admin', 'supplier']), supplierController.getAllSuppliers)

// GET /api/suppliers/:id
// Protected: admin, supplier
router.get('/api/suppliers/:id', verifyToken, checkRole(['admin', 'supplier']), supplierController.getSupplierById)

// POST /api/suppliers
// Protected: admin
router.post('/api/suppliers', verifyToken, checkRole(['admin']), supplierController.createSupplier)

// PUT /api/suppliers/:id
// Protected: admin, supplier
router.put('/api/suppliers/:id', verifyToken, checkRole(['admin', 'supplier']), supplierController.updateSupplier)

// DELETE /api/suppliers/:id
// Protected: admin
router.delete('/api/suppliers/:id', verifyToken, checkRole(['admin']), supplierController.deleteSupplier)
```

### Order Routes

```javascript
// GET /api/orders
// Protected: admin, supplier
router.get('/api/orders', verifyToken, checkRole(['admin', 'supplier']), orderController.getAllOrders)

// GET /api/orders/:id
// Protected: admin, supplier
router.get('/api/orders/:id', verifyToken, checkRole(['admin', 'supplier']), orderController.getOrderById)

// POST /api/orders
// Protected: admin
router.post('/api/orders', verifyToken, checkRole(['admin']), orderController.createOrder)

// PUT /api/orders/:id
// Protected: admin
router.put('/api/orders/:id', verifyToken, checkRole(['admin']), orderController.updateOrder)

// PATCH /api/orders/:id/status
// Protected: admin, supplier
router.patch('/api/orders/:id/status', verifyToken, checkRole(['admin', 'supplier']), orderController.updateOrderStatus)

// DELETE /api/orders/:id
// Protected: admin
router.delete('/api/orders/:id', verifyToken, checkRole(['admin']), orderController.deleteOrder)

// GET /api/orders/supplier/:supplierId
// Protected: admin, supplier
router.get('/api/orders/supplier/:supplierId', verifyToken, checkRole(['admin', 'supplier']), orderController.getOrdersBySupplier)
```

### Report Routes

```javascript
// GET /api/reports/dashboard
// Protected: all authenticated users
router.get('/api/reports/dashboard', verifyToken, reportController.getDashboardStats)

// GET /api/reports/meals
// Protected: admin, school
router.get('/api/reports/meals', verifyToken, checkRole(['admin', 'school']), reportController.getMealStatistics)

// GET /api/reports/attendance
// Protected: admin, school
router.get('/api/reports/attendance', verifyToken, checkRole(['admin', 'school']), reportController.getStudentAttendance)

// GET /api/reports/suppliers
// Protected: admin
router.get('/api/reports/suppliers', verifyToken, checkRole(['admin']), reportController.getSupplierPerformance)
```


## Example Usage

### Backend: Complete Authentication Flow

```javascript
// 1. User Registration
const newUser = {
  name: "John Doe",
  email: "john@school.com",
  password: "securepass123",
  role: "school"
}

const hashedPassword = await bcrypt.hash(newUser.password, 10)
const user = await User.create({
  ...newUser,
  password: hashedPassword
})

// 2. User Login
const credentials = {
  email: "john@school.com",
  password: "securepass123"
}

const result = await authenticateUser(credentials)
// Returns: { token: "jwt.token.here", user: { id, name, email, role } }

// 3. Protected Request
const config = {
  headers: {
    Authorization: `Bearer ${result.token}`
  }
}

const students = await axios.get('/api/students', config)
```

### Frontend: React Component with API Integration

```javascript
// StudentList Component
import { useState, useEffect } from 'react'
import apiService from '../services/api'

function StudentList() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    fetchStudents()
  }, [])
  
  const fetchStudents = async () => {
    try {
      setLoading(true)
      const data = await apiService.getStudents()
      setStudents(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      try {
        await apiService.deleteStudent(id)
        setStudents(students.filter(s => s._id !== id))
      } catch (err) {
        setError(err.message)
      }
    }
  }
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div className="student-list">
      <h2>Students</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>School</th>
            <th>Class</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.school}</td>
              <td>{student.class}</td>
              <td>{student.isActive ? 'Active' : 'Inactive'}</td>
              <td>
                <button onClick={() => handleDelete(student._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```


### Frontend: API Service Setup

```javascript
// services/api.js
import axios from 'axios'

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
    })
    
    this.setupInterceptors()
  }
  
  setupInterceptors() {
    // Add JWT token to all requests
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )
    
    // Handle 401 errors (redirect to login)
    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token')
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }
    )
  }
  
  // Auth
  async login(credentials) {
    return this.client.post('/auth/login', credentials)
  }
  
  // Students
  async getStudents() {
    return this.client.get('/students')
  }
  
  async createStudent(data) {
    return this.client.post('/students', data)
  }
  
  async updateStudent(id, data) {
    return this.client.put(`/students/${id}`, data)
  }
  
  async deleteStudent(id) {
    return this.client.delete(`/students/${id}`)
  }
  
  // Meals
  async getMeals() {
    return this.client.get('/meals')
  }
  
  async createMeal(data) {
    return this.client.post('/meals', data)
  }
  
  // Suppliers
  async getSuppliers() {
    return this.client.get('/suppliers')
  }
  
  async createSupplier(data) {
    return this.client.post('/suppliers', data)
  }
  
  // Orders
  async getOrders() {
    return this.client.get('/orders')
  }
  
  async updateOrderStatus(id, status) {
    return this.client.patch(`/orders/${id}/status`, { status })
  }
  
  // Reports
  async getDashboardStats() {
    return this.client.get('/reports/dashboard')
  }
}

export default new ApiService()
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Password Hashing Security

*For any* user registration or password update, the password stored in the database must be hashed and different from the plaintext password.

**Validates: Requirements 1.3, 17.1**

### Property 2: Password Hash Uniqueness

*For any* password, hashing it multiple times must produce different hash values due to salting.

**Validates: Requirement 17.6**

### Property 3: JWT Token Authentication Round-Trip

*For any* valid user credentials, authenticating must return a JWT token that can be decoded to retrieve the original user ID and role.

**Validates: Requirements 1.1, 1.4**

### Property 4: JWT Token Expiration

*For any* generated JWT token, the expiration time must be set to exactly 24 hours from creation.

**Validates: Requirements 1.5, 2.1**

### Property 5: Invalid Credentials Rejection

*For any* invalid email or password combination, authentication must fail and return an error.

**Validates: Requirement 1.2**

### Property 6: Email Format Validation

*For any* user registration or supplier update with invalid email format, the system must reject the request with a validation error.

**Validates: Requirements 1.6, 6.3, 10.2**

### Property 7: Password Length Enforcement

*For any* password shorter than 6 characters, user registration must be rejected.

**Validates: Requirement 1.7**

### Property 8: Email Uniqueness Constraint

*For any* attempt to register a user with an email that already exists, the system must return a 409 Conflict error.

**Validates: Requirement 1.8**

### Property 9: Token Verification for Protected Routes

*For any* request to a protected route with a valid JWT token, the system must verify the token and attach decoded user data to the request.

**Validates: Requirements 2.1, 2.5**

### Property 10: Invalid Token Rejection

*For any* request with a malformed or invalid JWT token, the system must return 401 Unauthorized.

**Validates: Requirement 2.3**

### Property 11: Admin Universal Access

*For any* resource and any admin user, the system must grant access without filtering.

**Validates: Requirements 3.1, 8.8**

### Property 12: School User Data Isolation

*For any* school user requesting student or meal data, the system must return only records associated with their school.

**Validates: Requirements 3.2, 3.3, 8.7, 9.4**

### Property 13: Supplier User Data Isolation

*For any* supplier user requesting order data, the system must return only orders assigned to their supplier.

**Validates: Requirements 3.4, 7.7**

### Property 14: Role-Based Access Denial

*For any* user attempting to access a resource not permitted for their role, the system must return 403 Forbidden.

**Validates: Requirement 3.5**

### Property 15: School User Student Assignment

*For any* school user creating a student, the system must automatically assign the student to the user's school, ignoring any school value in the request.

**Validates: Requirement 3.7**

### Property 16: Student Required Fields Validation

*For any* student creation request missing name, school, or class fields, the system must reject the request with 400 Bad Request.

**Validates: Requirements 4.1, 10.1**

### Property 17: Student Default Values

*For any* student creation without explicit isActive or attendance values, the system must set isActive to true and attendance to 0.

**Validates: Requirements 4.2, 4.3**

### Property 18: Student Sorting Consistency

*For any* student retrieval request, the system must return students sorted by creation date with newest first.

**Validates: Requirement 4.4**

### Property 19: Student Update Validation

*For any* student update request missing required fields, the system must reject the request.

**Validates: Requirement 4.5**

### Property 20: Student Deletion Completeness

*For any* admin user deleting a student, the student must be completely removed from the database and not appear in subsequent queries.

**Validates: Requirement 4.6**

### Property 21: Student Data Model Completeness

*For any* created student, the record must contain name, school, class, isActive, and attendance fields.

**Validates: Requirement 4.7**

### Property 22: Attendance Non-Negativity

*For any* student, the attendance value must always be non-negative.

**Validates: Requirements 4.8, 10.7**

### Property 23: Meal Required Fields Validation

*For any* meal creation request missing student ID or meal type, the system must reject the request.

**Validates: Requirements 5.1, 10.1**

### Property 24: Meal Default Values

*For any* meal creation without explicit date or served values, the system must set date to current date and served to false.

**Validates: Requirements 5.2, 5.3**

### Property 25: Meal Type Enum Validation

*For any* meal creation with a meal type not in {breakfast, lunch, dinner, snack}, the system must reject the request.

**Validates: Requirements 5.4, 10.6**

### Property 26: Meal Serving Attendance Increment

*For any* meal marked as served, the associated student's attendance count must be incremented by exactly 1.

**Validates: Requirement 5.5**

### Property 27: Meal Student Filtering

*For any* query for meals by student ID, the system must return all and only meals associated with that student.

**Validates: Requirement 5.6**

### Property 28: Meal Date Range Filtering

*For any* query for meals within a date range, the system must return all and only meals with dates within that range (inclusive).

**Validates: Requirements 5.7, 9.5**

### Property 29: Meal Referential Integrity

*For any* meal creation with a non-existent student ID, the system must reject the request with a validation error.

**Validates: Requirements 5.8, 10.5**

### Property 30: Supplier Required Fields Validation

*For any* supplier creation request missing name, phone, or email, the system must reject the request.

**Validates: Requirements 6.1, 10.1**

### Property 31: Supplier Data Model Completeness

*For any* created supplier, the record must contain name, contact information (phone, email), and itemsSupplied array.

**Validates: Requirement 6.2**

### Property 32: Supplier Multiple Items Support

*For any* supplier, the itemsSupplied array must support storing zero or more items.

**Validates: Requirement 6.6**

### Property 33: Order Required Fields Validation

*For any* order creation request missing supplier ID, items array, or delivery date, the system must reject the request.

**Validates: Requirements 7.1, 10.1**

### Property 34: Order Default Status

*For any* order creation without explicit status, the system must set status to "pending".

**Validates: Requirement 7.2**

### Property 35: Order Item Validation

*For any* order item missing name, quantity, or unit fields, the system must reject the order creation request.

**Validates: Requirements 7.3, 10.1**

### Property 36: Order Quantity Positivity

*For any* order item with quantity less than 1, the system must reject the order creation request.

**Validates: Requirements 7.4, 10.7**

### Property 37: Order Status Enum Validation

*For any* order creation or update with status not in {pending, delivered}, the system must reject the request.

**Validates: Requirements 7.5, 10.6**

### Property 38: Order Referential Integrity

*For any* order creation with a non-existent supplier ID, the system must reject the request with a validation error.

**Validates: Requirements 7.8, 10.5**

### Property 39: Order Items Non-Empty

*For any* order creation with an empty items array, the system must reject the request.

**Validates: Requirement 7.9**

### Property 40: Dashboard Statistics Accuracy

*For any* dashboard statistics request, the returned counts must accurately reflect the current database state for students, meals, orders, and suppliers.

**Validates: Requirements 8.1, 8.2, 8.3, 8.4, 8.5, 8.6**

### Property 41: ObjectId Format Validation

*For any* database query with an invalid ObjectId format, the system must reject the request with a validation error.

**Validates: Requirements 10.3, 10.4**

### Property 42: String Whitespace Trimming

*For any* record creation or update with leading or trailing whitespace in string fields, the system must trim the whitespace before storage.

**Validates: Requirement 10.4**

### Property 43: Validation Error Response Format

*For any* validation failure, the system must return 400 Bad Request with detailed field-specific error messages.

**Validates: Requirements 10.8, 11.2**

### Property 44: Password Exclusion from Responses

*For any* API response containing user data, the password field must never be included.

**Validates: Requirements 12.6, 17.2, 17.3**

### Property 45: Success Response Status Codes

*For any* successful API request, the response status must be 200 OK for retrievals/updates or 201 Created for resource creation.

**Validates: Requirements 12.1, 12.2**

### Property 46: JSON Response Format

*For any* API response, the content type must be JSON and property names must use camelCase.

**Validates: Requirements 12.4, 12.7**

### Property 47: Error Response Consistency

*For any* API error, the response must include a consistent error object structure with a descriptive message.

**Validates: Requirements 12.5, 11.8**

## Error Handling

### Error Scenario 1: Invalid Credentials

**Condition**: User provides incorrect email or password during login
**Response**: Return 401 status with message "Invalid credentials"
**Recovery**: User can retry with correct credentials; no account lockout on first attempt

### Error Scenario 2: Unauthorized Access

**Condition**: Request to protected route without valid JWT token
**Response**: Return 401 status with message "No token provided" or "Invalid token"
**Recovery**: Redirect user to login page; clear invalid token from storage

### Error Scenario 3: Insufficient Permissions

**Condition**: User attempts to access resource not allowed for their role
**Response**: Return 403 status with message "Forbidden: Insufficient permissions"
**Recovery**: Display error message; user remains on current page

### Error Scenario 4: Resource Not Found

**Condition**: Request for non-existent student, meal, supplier, or order
**Response**: Return 404 status with message "[Resource] not found"
**Recovery**: Display error message; redirect to list view

### Error Scenario 5: Validation Error

**Condition**: Request body missing required fields or contains invalid data
**Response**: Return 400 status with detailed validation errors
**Recovery**: Display validation errors on form; user corrects and resubmits

### Error Scenario 6: Database Connection Error

**Condition**: MongoDB connection fails or times out
**Response**: Return 500 status with message "Database connection error"
**Recovery**: Log error; retry connection; display maintenance message to user

### Error Scenario 7: Duplicate Email

**Condition**: User registration with email that already exists
**Response**: Return 409 status with message "Email already registered"
**Recovery**: Display error; user provides different email


### Error Scenario 8: Referential Integrity Violation

**Condition**: Attempt to delete student with existing meal records
**Response**: Return 409 status with message "Cannot delete student with existing meal records"
**Recovery**: Display error; suggest archiving student instead (set isActive = false)

## Testing Strategy

### Unit Testing Approach

**Framework**: Jest for backend, Vitest for frontend

**Backend Unit Tests**:
- Authentication functions (hashPassword, verifyToken, authenticateUser)
- Validation functions (validateEmail, validateOrderItems)
- Role-based filtering logic
- Controller methods with mocked database

**Frontend Unit Tests**:
- Component rendering with different props
- Form validation logic
- API service methods with mocked axios
- State management in components

**Key Test Cases**:
1. Password hashing produces different hash each time
2. JWT token verification succeeds with valid token
3. JWT token verification fails with expired token
4. Role-based filtering returns correct subset of data
5. Email validation accepts valid formats, rejects invalid
6. Order items validation requires positive quantities

**Coverage Goals**: Minimum 80% code coverage for critical paths

### Property-Based Testing Approach

**Property Test Library**: fast-check (JavaScript/TypeScript)

**Properties to Test**:

1. **Password Hashing Idempotence**
   - Property: ∀ password: bcrypt.compare(password, hash(password)) = true
   - Generates random passwords, verifies hash can be validated

2. **Role Filtering Consistency**
   - Property: ∀ data, role='school', school: filterByRole(data, role, school).every(item => item.school === school)
   - Generates random student arrays, verifies filtering correctness

3. **JWT Token Roundtrip**
   - Property: ∀ payload: verify(sign(payload)) = payload
   - Generates random payloads, verifies encode/decode consistency

4. **Email Validation Symmetry**
   - Property: ∀ validEmail: validateEmail(validEmail) = true
   - Generates valid email formats, ensures validation passes

5. **Order Total Calculation**
   - Property: ∀ order: calculateTotal(order) ≥ 0
   - Generates random orders, verifies total is non-negative

6. **Student Attendance Monotonicity**
   - Property: ∀ student, meal where meal.served=true: student.attendance after ≥ student.attendance before
   - Verifies attendance only increases when meals served

### Integration Testing Approach

**Framework**: Supertest for API testing

**Integration Test Scenarios**:

1. **Complete Authentication Flow**
   - Register user → Login → Access protected route → Verify response

2. **Student CRUD Workflow**
   - Create student → Retrieve student → Update student → Delete student
   - Verify each operation returns correct status and data

3. **Role-Based Access Control**
   - Login as school user → Attempt to access other school's students → Verify 403
   - Login as admin → Access all students → Verify 200

4. **Meal Tracking with Attendance**
   - Create student → Record served meal → Verify attendance incremented
   - Record unserved meal → Verify attendance unchanged

5. **Order Management Flow**
   - Create supplier → Create order → Update status to delivered → Verify changes

6. **Dashboard Statistics**
   - Create test data (students, meals, orders) → Fetch dashboard stats → Verify counts match

**Database Setup**: Use separate test database; reset before each test suite


## Performance Considerations

### Database Optimization

1. **Indexing Strategy**
   - Create index on User.email (unique) for fast login queries
   - Create compound index on Meal (student, date) for meal history queries
   - Create index on Student.school for role-based filtering
   - Create index on Order.supplier for supplier-specific queries

2. **Query Optimization**
   - Use lean() for read-only queries to skip Mongoose hydration
   - Implement pagination for large result sets (students, meals)
   - Use select() to limit returned fields when full documents not needed
   - Use Promise.all() for parallel independent queries (dashboard stats)

3. **Connection Pooling**
   - Configure MongoDB connection pool size based on expected load
   - Reuse database connections across requests
   - Implement connection retry logic with exponential backoff

### API Performance

1. **Response Caching**
   - Cache dashboard statistics for 5 minutes (low volatility)
   - Cache supplier list for 10 minutes (rarely changes)
   - Invalidate cache on relevant mutations

2. **Request Optimization**
   - Implement request rate limiting to prevent abuse
   - Use compression middleware (gzip) for response bodies
   - Minimize payload size by excluding unnecessary fields

3. **Frontend Performance**
   - Implement lazy loading for routes (React.lazy)
   - Debounce search inputs to reduce API calls
   - Use React.memo for expensive component renders
   - Implement virtual scrolling for large tables

### Scalability Targets

- Support 1000+ concurrent users
- API response time < 200ms for 95th percentile
- Database query time < 100ms for simple queries
- Frontend initial load < 3 seconds

## Security Considerations

### Authentication & Authorization

1. **Password Security**
   - Hash passwords with bcrypt (salt rounds = 10)
   - Enforce minimum password length (6 characters)
   - Never log or expose passwords in responses
   - Consider implementing password strength requirements

2. **JWT Token Security**
   - Store JWT secret in environment variable
   - Set reasonable expiration time (24 hours)
   - Use HTTPS in production to prevent token interception
   - Consider implementing refresh tokens for extended sessions

3. **Role-Based Access Control**
   - Validate user role on every protected route
   - Enforce data isolation for school role users
   - Prevent privilege escalation through API manipulation

### Input Validation & Sanitization

1. **Request Validation**
   - Validate all request bodies against schemas
   - Sanitize user inputs to prevent NoSQL injection
   - Validate ObjectId format before database queries
   - Implement request size limits

2. **XSS Prevention**
   - Sanitize user-generated content before rendering
   - Use React's built-in XSS protection (JSX escaping)
   - Set appropriate Content-Security-Policy headers

### API Security

1. **CORS Configuration**
   - Configure CORS to allow only trusted origins
   - Restrict allowed methods and headers
   - Use credentials: true for cookie-based auth (if implemented)

2. **Rate Limiting**
   - Implement rate limiting per IP address
   - Stricter limits for authentication endpoints
   - Return 429 status when limit exceeded

3. **Error Handling**
   - Never expose stack traces in production
   - Log errors server-side for debugging
   - Return generic error messages to clients
   - Implement centralized error handling middleware

### Data Protection

1. **Sensitive Data**
   - Never store passwords in plain text
   - Consider encrypting sensitive fields (contact info)
   - Implement audit logging for data modifications

2. **Database Security**
   - Use MongoDB authentication
   - Restrict database user permissions
   - Enable MongoDB encryption at rest (production)
   - Regular database backups

## Dependencies

### Backend Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^7.0.0",
  "cors": "^2.8.5",
  "dotenv": "^16.0.3",
  "jsonwebtoken": "^9.0.0",
  "bcryptjs": "^2.4.3"
}
```

**Development Dependencies**:
```json
{
  "nodemon": "^2.0.22",
  "jest": "^29.5.0",
  "supertest": "^6.3.3"
}
```

### Frontend Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.10.0",
  "axios": "^1.4.0"
}
```

**Optional Dependencies**:
```json
{
  "tailwindcss": "^3.3.0",
  "chart.js": "^4.3.0",
  "react-chartjs-2": "^5.2.0"
}
```

**Development Dependencies**:
```json
{
  "vite": "^4.3.0",
  "@vitejs/plugin-react": "^4.0.0",
  "vitest": "^0.31.0"
}
```

### External Services

- **MongoDB Atlas** (or local MongoDB): Database hosting
- **Environment Variables**: Configuration management (.env file)

### System Requirements

- Node.js >= 16.x
- MongoDB >= 5.x
- Modern web browser with ES6+ support
