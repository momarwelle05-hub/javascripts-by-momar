const products = [
  { name: "Lampe de chevet LED", category: "Maison", price: 35 },
  { name: "Horloge murale", category: "Maison", price: 25 },
  { name: "Vase décoratif", category: "Maison", price: 45 },
  { name: "Coussin design", category: "Maison", price: 20 },
  { name: "iPhone 15", category: "Électronique", price: 899 },
  { name: "Samsung Galaxy S24", category: "Électronique", price: 849 },
  { name: "iPad Air", category: "Électronique", price: 699 },
  { name: "AirPods Pro 2", category: "Électronique", price: 279 },
  { name: "MacBook Air M3", category: "Informatique", price: 1299 },
  { name: "Dell XPS 15", category: "Informatique", price: 1599 },
  { name: "Clavier mécanique", category: "Informatique", price: 89 },
  { name: "Souris sans fil", category: "Informatique", price: 49 },
  { name: "Nike Air Max", category: "Vêtements", price: 140 },
  { name: "Adidas Ultraboost", category: "Vêtements", price: 180 },
  { name: "Jean Levi's 501", category: "Vêtements", price: 90 },
  { name: "Sweat à capuche", category: "Vêtements", price: 65 },
  { name: "PlayStation 5", category: "Gaming", price: 549 },
  { name: "Xbox Series X", category: "Gaming", price: 499 },
  { name: "Nintendo Switch OLED", category: "Gaming", price: 349 },
  { name: "Manette sans fil", category: "Gaming", price: 69 }
];
products.forEach((product) => {
    console.log(`${product.name} : ${product.price} €`);
});
const names = products.map((product) => product.name);
console.log(name);
const homeProducts = products.filter((product) => product.category === "Maison");
console.log(homeProducts.lenght);
const cheapProducts = products.filter((product) => product.price < 30);
const cheapNames = cheapProducts.map((product) => product.name);
console.log(cheapNames);
const labels = products.map((product) => `${product.name} (${product.price} €)`);
console.log(labels*);
