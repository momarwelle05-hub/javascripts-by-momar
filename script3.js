const cart = [
  { name: "T-shirt", price: 20, quantity: 2 },
  { name: "Casquette", price: 15, quantity: 1 },
  { name: "Sweat", price: 45, quantity: 1 },
];
console.log(cart.length);

const formatPrice = (price) => `${price} €`;

function getLineTotal(item) {
    return item.price * item.quantity;
}

function printCart(items) {
    items.forEach((item) => {
        console.log(`- ${item.name} x${item.quantity} : ${formatPrice(getLineTotal(item))}`);
        });
}
printCart(cart);
function getCartTotal(items) {
    let total = 0;
    items.forEach((item) => {
        total = total + getLineTotal(item);
    });
    return total;
}
console.log(getCartTotal(cart));
