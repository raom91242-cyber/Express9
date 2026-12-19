const express = require('express');
const product = require('./routes/productRoutes');

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.use('/api/product', product);

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});