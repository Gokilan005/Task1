const express = require('express');
const router = express.Router();
const formController = require('../controllers/formController');

router.get('/', (req, res) => {
  res.render('index');
});

router.post('/submit', formController.handleSubmit);

module.exports = router;