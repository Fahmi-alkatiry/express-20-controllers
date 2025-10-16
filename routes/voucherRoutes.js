// routes/voucherRoutes.js

const router = require("express").Router();


const {
  createVoucher,
  getAllVouchers,
  validateVoucher,
} = require('../controllers/voucherController');

router.post('/validate', validateVoucher);

router.post('/', createVoucher);
router.get('/', getAllVouchers);


module.exports = router;