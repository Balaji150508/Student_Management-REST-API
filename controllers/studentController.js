const { pool } = require('../config/db');

function validateStudent(data) {
  const errors = [];
  if (!data.name || !data.name.trim()) errors.push('Name is required');
  if (!data.email || !data.email.trim()) errors.push('Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Invalid email format');
  if (!data.phone || !data.phone.trim()) errors.push('Phone is required');
  if (!data.age && data.age !== 0) errors.push('Age is required');
  else if (isNaN(data.age) || data.age < 15 || data.age > 60) errors.push('Age must be between 15 and 60');
  if (!data.student_id || !data.student_id.trim()) errors.push('Student ID is required');
  if (!data.course || !data.course.trim()) errors.push('Course is required');
  return errors;
}

// POST /api/students
exports.createStudent = async (req, res, next) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const { name, email, phone, age, student_id, course, year } = req.body;

    const [result] = await pool.execute(
      'INSERT INTO students (name, email, phone, age, student_id, course, year) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name.trim(), email.trim(), phone.trim(), parseInt(age), student_id.trim(), course.trim(), year || '1st']
    );

    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: rows[0],
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/students
exports.getAllStudents = async (req, res, next) => {
  try {
    const { search, course, sort, order, page, limit } = req.query;
    let sql = 'SELECT * FROM students';
    let countSql = 'SELECT COUNT(*) as total FROM students';
    const params = [];
    const countParams = [];
    const conditions = [];

    if (search) {
      conditions.push('(name LIKE ? OR email LIKE ? OR student_id LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like);
      countParams.push(like, like, like);
    }

    if (course) {
      conditions.push('course = ?');
      params.push(course);
      countParams.push(course);
    }

    if (conditions.length > 0) {
      const where = ' WHERE ' + conditions.join(' AND ');
      sql += where;
      countSql += where;
    }

    const validSort = ['name', 'email', 'age', 'course', 'created_at'].includes(sort) ? sort : 'created_at';
    const validOrder = order === 'asc' ? 'ASC' : 'DESC';
    sql += ` ORDER BY ${validSort} ${validOrder}`;

    const pageNum = Math.max(1, parseInt(page) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const offset = (pageNum - 1) * pageSize;
    sql += ` LIMIT ${pageSize} OFFSET ${offset}`;

    const [rows] = await pool.execute(sql, params);
    const [countResult] = await pool.execute(countSql, countParams);
    const total = countResult[0].total;

    res.status(200).json({
      success: true,
      count: rows.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / pageSize),
      data: rows,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/stats
exports.getStats = async (req, res, next) => {
  try {
    const [totalResult] = await pool.execute('SELECT COUNT(*) as total FROM students');
    const [courseResult] = await pool.execute(
      'SELECT course, COUNT(*) as count FROM students GROUP BY course ORDER BY count DESC'
    );
    const [recentResult] = await pool.execute(
      'SELECT * FROM students ORDER BY created_at DESC LIMIT 5'
    );
    const [avgResult] = await pool.execute('SELECT AVG(age) as avg_age FROM students');

    res.status(200).json({
      success: true,
      data: {
        total: totalResult[0].total,
        avgAge: Math.round(avgResult[0].avg_age) || 0,
        courses: courseResult,
        recent: recentResult,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/:id
exports.getStudent = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

// PUT /api/students/:id
exports.updateStudent = async (req, res, next) => {
  try {
    const [existing] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const errors = validateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const { name, email, phone, age, student_id, course, year } = req.body;

    await pool.execute(
      'UPDATE students SET name = ?, email = ?, phone = ?, age = ?, student_id = ?, course = ?, year = ? WHERE id = ?',
      [name.trim(), email.trim(), phone.trim(), parseInt(age), student_id.trim(), course.trim(), year || '1st', req.params.id]
    );

    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: rows[0],
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/students/:id
exports.deleteStudent = async (req, res, next) => {
  try {
    const [existing] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};
