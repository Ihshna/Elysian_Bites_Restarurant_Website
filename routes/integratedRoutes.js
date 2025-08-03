const express = require('express'); 
const { getUserDashboard } = require('../controllers/IntegratedController'); 
const router = express.Router(); 
 
router.get('/user/:userId/dashboard', getUserDashboard); 
 
module.exports = router; 
 
