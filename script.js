let cart = [];
let total = 0;
let quantity = 0;

// Add to cart
function addToCart(productName, price) {

    // Check if product already exists
    let existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.qty += 1;
        existingProduct.totalPrice += price;
    } else {
        cart.push({
            name: productName,
            price: price,
            qty: 1,
            totalPrice: price
        });
    }

    localStorage.setItem("cart",350.stringify[cart];
    alert("product added to cart");
}