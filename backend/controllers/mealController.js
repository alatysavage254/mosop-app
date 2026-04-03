import Meal from '../models/Meal.js';
import Student from '../models/Student.js';

// Get all meals (with role-based filtering)
export const getAllMeals = async (req, res, next) => {
  try {
    let query = {};
    
    // School users can only see meals for their school's students
    if (req.user.role === 'school') {
      const schoolStudents = await Student.find({ school: req.user.school }).select('_id');
      const studentIds = schoolStudents.map(s => s._id);
      query.student = { $in: studentIds };
    }
    
    const meals = await Meal.find(query).populate('student').sort({ createdAt: -1 });
    res.json(meals);
  } catch (error) {
    next(error);
  }
};

// Get meal by ID
export const getMealById = async (req, res, next) => {
  try {
    const meal = await Meal.findById(req.params.id).populate('student');
    
    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    // School users can only access meals for their school's students
    if (req.user.role === 'school' && meal.student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    res.json(meal);
  } catch (error) {
    next(error);
  }
};

// Create meal
export const createMeal = async (req, res, next) => {
  try {
    const { student: studentId, date, mealType, served } = req.body;
    
    if (!studentId || !mealType) {
      return res.status(400).json({ error: 'Student ID and meal type are required' });
    }
    
    // Validate student exists
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(400).json({ error: 'Student not found' });
    }
    
    // School users can only create meals for their school's students
    if (req.user.role === 'school' && student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    const meal = await Meal.create({
      student: studentId,
      date: date || new Date(),
      mealType,
      served: served || false
    });
    
    // If meal is served, increment student attendance
    if (meal.served) {
      student.attendance += 1;
      await student.save();
    }
    
    const populatedMeal = await Meal.findById(meal._id).populate('student');
    res.status(201).json(populatedMeal);
  } catch (error) {
    next(error);
  }
};

// Update meal
export const updateMeal = async (req, res, next) => {
  try {
    const meal = await Meal.findById(req.params.id).populate('student');
    
    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    // School users can only update meals for their school's students
    if (req.user.role === 'school' && meal.student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    const { date, mealType, served } = req.body;
    const wasServed = meal.served;
    
    if (date) meal.date = date;
    if (mealType) meal.mealType = mealType;
    if (served !== undefined) meal.served = served;
    
    await meal.save();
    
    // Update student attendance if served status changed
    if (!wasServed && meal.served) {
      const student = await Student.findById(meal.student._id);
      student.attendance += 1;
      await student.save();
    } else if (wasServed && !meal.served) {
      const student = await Student.findById(meal.student._id);
      student.attendance = Math.max(0, student.attendance - 1);
      await student.save();
    }
    
    const updatedMeal = await Meal.findById(meal._id).populate('student');
    res.json(updatedMeal);
  } catch (error) {
    next(error);
  }
};

// Delete meal (admin only)
export const deleteMeal = async (req, res, next) => {
  try {
    const meal = await Meal.findById(req.params.id);
    
    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    // If meal was served, decrement student attendance
    if (meal.served) {
      const student = await Student.findById(meal.student);
      if (student) {
        student.attendance = Math.max(0, student.attendance - 1);
        await student.save();
      }
    }
    
    await Meal.findByIdAndDelete(req.params.id);
    res.json({ message: 'Meal deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Get meals by student
export const getMealsByStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.studentId);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    // School users can only access their school's students
    if (req.user.role === 'school' && student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    const meals = await Meal.find({ student: req.params.studentId })
      .populate('student')
      .sort({ date: -1 });
    
    res.json(meals);
  } catch (error) {
    next(error);
  }
};
