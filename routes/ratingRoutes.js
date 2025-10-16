// routes/ratingRoutes.js

const router = require("express").Router();


const {
  addRating,
  getRatingsByProduct,
} = require('../controllers/ratingController');

router.post('/', addRating);

router.get('/product/:productId', getRatingsByProduct);

module.exports = router;