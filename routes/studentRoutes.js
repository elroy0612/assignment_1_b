const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/', studentController.getAllStudent);
router.get('/:id', studentController.getOne);
router.post('/', studentController.addStudent);
router.delete('/:id', studentController.deleteStudent);

module.exports = router;