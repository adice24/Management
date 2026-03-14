const express = require('express');
const { 
  getInterns, 
  getIntern, 
  createIntern, 
  updateIntern, 
  deleteIntern,
  getAnalytics
} = require('../controllers/internController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All routes below are protected

router.get('/analytics', getAnalytics);
router.route('/')
  .get(getInterns)
  .post(createIntern);

router.route('/:id')
  .get(getIntern)
  .put(updateIntern)
  .delete(deleteIntern);

module.exports = router;
