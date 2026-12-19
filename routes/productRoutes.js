const express = require('express');
const product = require('../controller/productController')

const router = express.Router();

router.get("/", product.getProduct);

router.post('/', product.postProducts)

module.exports = router;