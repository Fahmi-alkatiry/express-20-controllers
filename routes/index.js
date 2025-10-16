// routes/index.js

const router = require('express').Router();

// router.use('/student', require('./student'));

// router.use('/book', require('./book'));
router.use('/user', require('./userRoutes.js'));
router.use('/product', require('./productRoutes.js'));
router.use('/order', require('./orderRoutes.js'));
router.use('/buyers', require('./buyerRoutes.js'));
router.use('/vouchers', require('./voucherRoutes.js'));
router.use('/ratings', require('./ratingRoutes.js'));

router.get('/', (req, res) => {
  res.json({
    message: 'Saya berhasil menginstall express!'
  })
});


router.post('/', (req, res) => {
  res.json({
    message: 'Ini adalah halaman POST!'
  })
});

router.put('/', (req, res) => {
  res.json({
    message: 'Ini adalah halaman PUT!'
  })
});

router.delete('/', (req, res) => {
  res.json({
    message: 'Ini adalah halaman DELETE!'
  })
});


module.exports = router;

// npm install prisma
// npm install @prisma/client
// npx prisma init
