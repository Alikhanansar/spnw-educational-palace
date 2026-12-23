const express = require('express');
const { getOverview } = require('../controllers/dashboard.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect, authorizeRoles('super_admin', 'admin'));

router.get('/', getOverview);
router.get('/overview', getOverview);

module.exports = router;
