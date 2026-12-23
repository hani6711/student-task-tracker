const express = require('express');
const tasks = require('../controllers/taskController');

const router = express.Router();

router.get('/', tasks.getAll);
router.get('/:id', tasks.getOne);
router.post('/', tasks.create);
router.put('/:id', tasks.replace);
router.patch('/:id', tasks.update);
router.delete('/:id', tasks.remove);

module.exports = router;
