const express = require('express');
const router = express.Router();
const controller = require('../controllers/dataController');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.delete('/:id', controller.deleteById);
router.get('/search/:term', controller.search);
router.post('/filter', controller.filter);

module.exports = router;