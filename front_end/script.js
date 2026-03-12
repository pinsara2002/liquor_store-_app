document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
});

function fetchProducts() {
    fetch('http://localhost:8080/api/products')
        .then(response => response.json())
        .then(products => {
            const container = document.getElementById('product-container');
            container.innerHTML = ''; // පැරණි දත්ත මකන්න

            products.forEach(item => {
                const card = `
                    <div class="card">
                        <h3>${item.name}</h3>
                        <p>Category: ${item.category}</p>
                        <p class="price">Rs. ${item.price.toFixed(2)}</p>
                        <p>Stock: ${item.stockQuantity}</p>
                        <button onclick="addToCart('${item.name}')">Add to Cart</button>
                    </div>
                `;
                container.innerHTML += card;
            });
        })
        .catch(error => console.error('Error fetching data:', error));
}

let cartCount = 0;
function addToCart(name) {
    cartCount++;
    document.getElementById('cart-counter').innerText = `Cart: ${cartCount} items`;
    alert(name + " added to cart!");
}