const express = require('express');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/profile', (req, res) => {
  res.json({
    status: 'success',
    data: req.user
  });
});

module.exports = router;