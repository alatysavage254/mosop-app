import Student from '../models/Student.js';

// Get all students (with role-based filtering)
export const getAllStudents = async (req, res, next) => {
  try {
    let query = {};
    
    // School users can only see their school's students
    if (req.user.role === 'school') {
      query.school = req.user.school;
    }
    
    const students = await Student.find(query).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    next(error);
  }
};

// Get student by ID
export const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    // School users can only access their school's students
    if (req.user.role === 'school' && student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    res.json(student);
  } catch (error) {
    next(error);
  }
};

// Create student
export const createStudent = async (req, res, next) => {
  try {
    const { name, school, class: studentClass, isActive } = req.body;
    
    if (!name || !studentClass) {
      return res.status(400).json({ error: 'Name and class are required' });
    }
    
    // School users can only create students for their school
    const studentSchool = req.user.role === 'school' ? req.user.school : school;
    
    if (!studentSchool) {
      return res.status(400).json({ error: 'School is required' });
    }
    
    const student = await Student.create({
      name,
      school: studentSchool,
      class: studentClass,
      isActive: isActive !== undefined ? isActive : true,
      attendance: 0
    });
    
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

// Update student
export const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    // School users can only update their school's students
    if (req.user.role === 'school' && student.school !== req.user.school) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    const { name, class: studentClass, isActive, attendance } = req.body;
    
    if (name) student.name = name;
    if (studentClass) student.class = studentClass;
    if (isActive !== undefined) student.isActive = isActive;
    if (attendance !== undefined) student.attendance = attendance;
    
    await student.save();
    res.json(student);
  } catch (error) {
    next(error);
  }
};

// Delete student (admin only)
export const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    next(error);
  }
};
