const express = require('express');
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStats,
  getStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

router.get('/stats', getStats);
router.post('/', createStudent);
router.get('/', getAllStudents);
router.get('/:id', getStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
