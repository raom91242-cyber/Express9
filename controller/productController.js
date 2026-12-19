const path = require('path');
const getProduct = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "product.html"));
}


const postProducts = (req, res) => {
    const data = req.body;
    res.json({ value: data.productName })
}
module.exports = {
    getProduct,
    postProducts
}