const express = require('express');
const product = require('../controller/productController')

const router = express.Router();

router.get("/", product.getProduct);

module.exports = router;