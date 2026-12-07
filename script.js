function formatPrice(price) {
     return price + "€";
}
console.log(formatPrice(20));
function getTotal(price , quantity = 1) {
     return price = quantity;
};
console.log(getTotal(15, 3));
console.log(getTotal(15));
function isFreeShipping(total) {
    return total >= 50;
}
function getShippingCost(total) {
    if (isFreeShipping(total)) {
        return 0;
    } else {
        return 5;
    }
}
let total = 45;
let shipping = getShippingCost(total);
console.log(`Total : ${formatPrice(total)} . Livraison : ${formatPrice(shipping)}`);