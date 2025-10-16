// routes/productRoutes.js

const router = require("express").Router();


const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

router.post('/', createProduct); 
router.get('/', getAllProducts); 
router.get('/:id', getProductById); 
router.patch('/:id', updateProduct); 
router.delete('/:id', deleteProduct); 

module.exports = router;