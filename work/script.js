const cities = ["Andijon", "Samarqand", "Tashkent", "Namangan"];
const list = document.querySelector("#citiesList");

console.log(cities);


cities.forEach(function(city) {
    const li = document.createElement("li");
    li.textContent = city;
    list.append(li)
});


const prices = ["10000", "5000", "20000", "125000"];

const newPrice = prices.map(function(price) {
    return price * 1.1;
});
console.log(newPrice);
list.append(...newPrice)