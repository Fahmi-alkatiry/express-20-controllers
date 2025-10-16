// routes/buyerRoutes.js

const router = require("express").Router();


const {
  registerBuyer,
  getBuyerProfile,
  updateBuyerProfile,
  getAllBuyers
} = require('../controllers/buyerController.js');

router.post('/register', registerBuyer);

router.get('/profile/:id', getBuyerProfile);
router.get('/', getAllBuyers);
router.put('/profile/:id', updateBuyerProfile);

module.exports = router;