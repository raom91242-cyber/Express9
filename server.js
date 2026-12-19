const express = require('express');
const product = require('./routes/productRoutes');

const app = express();

app.use('/api/product', product);


app.listen(3200, () => {
    console.log("Server is running on port 3200");
});