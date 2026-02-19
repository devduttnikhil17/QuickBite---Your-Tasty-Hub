function getCart() {
    const data = JSON.parse(localStorage.getItem("cart"));
    if (!data || !Array.isArray(data.items)) return [];
    return data.items;
}

function saveCart(items) {
    const existing = JSON.parse(localStorage.getItem("cart")) || {};
    const restaurantId = existing.restaurantId || null;

    localStorage.setItem("cart", JSON.stringify({
        restaurantId: restaurantId,
        items: items
    }));
}


        function renderCart() {
            const cart = getCart();
            const container = document.getElementById("cartItems");

            if (cart.length === 0) {
                container.innerHTML = `
            <div class="empty">
                <i class="fas fa-shopping-cart fa-3x"></i>
                <h3>Your cart is empty</h3>
            </div>
        `;
                updateTotals();
                return;
            }

            container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">$${item.price}</div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id},${item.qty - 1})">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id},${item.qty + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join("");

            updateTotals();
        }

        function changeQty(id, qty) {
            let cart = getCart();
            const item = cart.find(i => i.id === id);
            if (!item) return;

            if (qty < 1) {
                cart = cart.filter(i => i.id !== id);
            } else {
                item.qty = qty;
            }

            saveCart(cart);
            renderCart();
        }

        function removeItem(id) {
            let cart = getCart().filter(i => i.id !== id);
            saveCart(cart);
            renderCart();
        }

        function updateTotals() {
            const cart = getCart();
            const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

            document.getElementById("subtotal").textContent = "$" + total;
            document.getElementById("total").textContent = "$" + total;
        }

        renderCart();




        function goToPayment() {

            const cartData = JSON.parse(localStorage.getItem("cart"));

            if (!cartData || !cartData.items || cartData.items.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            window.location.href = "payment.html";
        }



       window.addEventListener("load", () => {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    const minimumTime = 800; // premium feel
    const startTime = Date.now();

    const hideLoader = () => {
        const elapsed = Date.now() - startTime;
        const remainingTime = minimumTime - elapsed;

        setTimeout(() => {
            loader.classList.add("hide");

            setTimeout(() => {
                loader.remove();
            }, 600);

        }, remainingTime > 0 ? remainingTime : 0);
    };

    hideLoader();
});

