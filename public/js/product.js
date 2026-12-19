const onSubmitHandler = (e) => {
    e.preventDefault();

    const product = e.target.productName.value;

    const obj = {
        "productName": product
    };

    axios.post('/api/product', obj)
        .then((result) => {
            console.log("Your productName is :" + result.data.value);
        });
}