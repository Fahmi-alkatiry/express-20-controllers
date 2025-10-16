// routes/orderRoutes.js
const router = require("express").Router();


const {
  createOrder,
  getOrdersByBuyer,
  getOrderDetailById,
  getAllOrders
} = require('../controllers/orderController');

router.post('/', createOrder);
router.get('/', getAllOrders);
router.get('/buyer/:buyerId', getOrdersByBuyer);
router.get('/:orderId', getOrderDetailById);

module.exports = router;