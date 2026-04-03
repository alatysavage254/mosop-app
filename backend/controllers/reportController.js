import Student from '../models/Student.js';
import Meal from '../models/Meal.js';
import Order from '../models/Order.js';
import Supplier from '../models/Supplier.js';

// Get dashboard statistics
export const getDashboardStats = async (req, res, next) => {
  try {
    let studentQuery = {};
    let mealQuery = {};
    
    // School users see only their school's data
    if (req.user.role === 'school') {
      studentQuery.school = req.user.school;
      
      const schoolStudents = await Student.find(studentQuery).select('_id');
      const studentIds = schoolStudents.map(s => s._id);
      mealQuery.student = { $in: studentIds };
    }
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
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
        date: { $gte: today, $lt: tomorrow },
        served: true
      }),
      Order.countDocuments({ status: 'pending' }),
      Supplier.countDocuments({})
    ]);
    
    res.json({
      totalStudents,
      activeStudents,
      totalMeals,
      mealsServedToday,
      pendingOrders,
      totalSuppliers
    });
  } catch (error) {
    next(error);
  }
};

// Get meal statistics
export const getMealStatistics = async (req, res, next) => {
  try {
    let query = {};
    
    // School users see only their school's data
    if (req.user.role === 'school') {
      const schoolStudents = await Student.find({ school: req.user.school }).select('_id');
      const studentIds = schoolStudents.map(s => s._id);
      query.student = { $in: studentIds };
    }
    
    // Date range filtering
    if (req.query.startDate || req.query.endDate) {
      query.date = {};
      if (req.query.startDate) query.date.$gte = new Date(req.query.startDate);
      if (req.query.endDate) query.date.$lte = new Date(req.query.endDate);
    }
    
    const mealStats = await Meal.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$mealType',
          total: { $sum: 1 },
          served: { $sum: { $cond: ['$served', 1, 0] } }
        }
      }
    ]);
    
    res.json(mealStats);
  } catch (error) {
    next(error);
  }
};

// Get student attendance report
export const getStudentAttendance = async (req, res, next) => {
  try {
    let query = {};
    
    // School users see only their school's data
    if (req.user.role === 'school') {
      query.school = req.user.school;
    }
    
    const students = await Student.find(query)
      .select('name school class attendance isActive')
      .sort({ attendance: -1 });
    
    res.json(students);
  } catch (error) {
    next(error);
  }
};

// Get supplier performance (admin only)
export const getSupplierPerformance = async (req, res, next) => {
  try {
    const supplierStats = await Order.aggregate([
      {
        $group: {
          _id: '$supplier',
          totalOrders: { $sum: 1 },
          deliveredOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: 'suppliers',
          localField: '_id',
          foreignField: '_id',
          as: 'supplierInfo'
        }
      },
      {
        $unwind: '$supplierInfo'
      },
      {
        $project: {
          supplierName: '$supplierInfo.name',
          totalOrders: 1,
          deliveredOrders: 1,
          completionRate: {
            $multiply: [
              { $divide: ['$deliveredOrders', '$totalOrders'] },
              100
            ]
          }
        }
      }
    ]);
    
    res.json(supplierStats);
  } catch (error) {
    next(error);
  }
};
