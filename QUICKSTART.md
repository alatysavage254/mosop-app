# Quick Start Guide

## ✅ Application is Running!

Your School Feeding Program Management System is now live and ready to use.

### 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### 🚀 Getting Started

1. **Open your browser** and go to: http://localhost:3000

2. **Register a new account**:
   - Click "Register" on the login page
   - Fill in your details:
     - Name: Your name
     - Email: your@email.com
     - Password: (minimum 6 characters)
     - Role: Choose one:
       - **Admin** - Full system access
       - **School** - Manage students and meals (requires school name)
       - **Supplier** - View and manage orders
   - Click "Register"

3. **Start using the system**:
   - You'll be automatically logged in and redirected to the dashboard
   - Navigate using the sidebar menu

### 📊 Features Available

#### For Admin Users:
- ✅ Dashboard with all statistics
- ✅ Manage students (create, edit, delete)
- ✅ Track meals and attendance
- ✅ Manage suppliers
- ✅ Create and track orders
- ✅ View all reports

#### For School Users:
- ✅ Dashboard with school statistics
- ✅ Manage students in their school
- ✅ Record meals for students
- ✅ View meal statistics and attendance reports

#### For Supplier Users:
- ✅ View dashboard statistics
- ✅ View and manage suppliers
- ✅ View and update order status

### 🔧 Development Commands

**Backend** (in `backend/` directory):
```bash
pnpm dev      # Start development server with auto-reload
pnpm start    # Start production server
```

**Frontend** (in `frontend/` directory):
```bash
pnpm dev      # Start development server with HMR
pnpm build    # Build for production
pnpm preview  # Preview production build
```

### 🗄️ Database

MongoDB is running and connected at: `mongodb://localhost:27017/school-feeding`

You can view/manage data using:
- MongoDB Compass (GUI)
- mongosh (CLI)

### 📝 Sample Data

To test the system, try:

1. **Create a School User**:
   - Register with role "School"
   - School name: "Green Valley School"

2. **Add Students**:
   - Go to Students page
   - Click "Add Student"
   - Add a few students

3. **Record Meals**:
   - Go to Meals page
   - Click "Record Meal"
   - Select a student and mark as served
   - Notice attendance increases automatically

4. **Create Admin User** (for full access):
   - Register another account with role "Admin"
   - Login with admin account
   - You'll see all schools' data

### 🛠️ Troubleshooting

**Backend not connecting to MongoDB?**
- Make sure MongoDB is running: `mongod`
- Check connection string in `backend/.env`

**Frontend can't reach backend?**
- Check backend is running on port 5000
- Check `frontend/.env` has correct API URL

**Port already in use?**
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

### 📚 API Documentation

Full API documentation is available in the main README.md file.

Key endpoints:
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login
- GET `/api/students` - Get students
- POST `/api/meals` - Record meal
- GET `/api/reports/dashboard` - Dashboard stats

### 🎯 Next Steps

1. Explore the dashboard
2. Add some students
3. Record meals and watch attendance update
4. Check out the reports page
5. Try different user roles to see access control in action

### 💡 Tips

- School users can only see their own school's data
- Marking a meal as "served" automatically increments student attendance
- Admin users can delete records, other roles cannot
- JWT tokens expire after 24 hours

---

**Need help?** Check the main README.md for detailed documentation.

**Enjoying the app?** Star the repository! ⭐
