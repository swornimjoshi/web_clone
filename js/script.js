const products = [
{
name: "Apple",
price: 3,
image: "https://cdn-icons-png.flaticon.com/512/415/415733.png"
},
{
name: "Milk",
price: 2,
image: "https://cdn-icons-png.flaticon.com/512/685/685655.png"
},
{
name: "Vegetables",
price: 4,
image: "https://cdn-icons-png.flaticon.com/512/766/766390.png"
},
{
name: "Chocolate",
price: 5,
image: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
}
];

let cart = 0;

const container = document.getElementById("productContainer");

if(container){

products.forEach(p => {

container.innerHTML += `
<div class="col-md-3 col-sm-6">
<div class="card product-card">

<img src="${p.image}" class="card-img-top">

<div class="card-body text-center">
<h6>${p.name}</h6>
<p class="text-success fw-bold">$${p.price}</p>
<button class="btn btn-success addBtn">Add to Cart</button>
</div>

</div>
</div>
`;
});

document.querySelectorAll(".addBtn").forEach(btn => {

btn.addEventListener("click", () => {
cart++;
document.querySelectorAll(".cart-count").forEach(c => {
c.innerText = cart;
});
});

});

}
