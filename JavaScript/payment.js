        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        
        let currentPayment = "cod";

        function selectPayment(method, el) {
            currentPayment = method;
            document.querySelectorAll(".payment-option")
                .forEach(p => p.classList.remove("active"));
            el.classList.add("active");

            document.getElementById("upiField").style.display = method === "upi" ? "block" : "none";
            document.getElementById("cardFields").style.display = method === "card" ? "block" : "none";
        }

        /* CART LOAD */
        function getCart() {
            return JSON.parse(localStorage.getItem("cart")) || null;
        }

        function loadSummary() {

            const cartData = getCart();
            const container = document.getElementById("orderItems");

            if (!cartData || !cartData.items || cartData.items.length === 0) {
                container.innerHTML = "<p>Your cart is empty</p>";
                document.getElementById("subtotal").textContent = "$0";
                document.getElementById("total").textContent = "$0";
                return;
            }

            container.innerHTML = "";
            let subtotal = 0;

            cartData.items.forEach(item => {
                const itemTotal = item.price * item.qty;
                subtotal += itemTotal;

                container.innerHTML += `
            <div class="summary-row">
                <span>${item.name} × ${item.qty}</span>
                <span>$${itemTotal}</span>
            </div>
        `;
            });

            document.getElementById("subtotal").textContent = "$" + subtotal;
            document.getElementById("total").textContent = "$" + subtotal;
        }

function placeOrder() {

    let cartData = JSON.parse(localStorage.getItem("cart"));

    if (!cartData || !cartData.items || cartData.items.length === 0) {
        alert("Cart is empty!");
        return;
    }

    // Show loading popup
    document.getElementById("loadingPopup").style.display = "flex";

    setTimeout(() => {

        // Save order
        localStorage.setItem("lastOrder", JSON.stringify(cartData));

        // Hide loading
        document.getElementById("loadingPopup").style.display = "none";

        // Show success popup
        document.getElementById("successPopup").style.display = "flex";

    }, 2000); // 2 sec animation
}





        loadSummary();

        window.addEventListener('load', () => {
            const loader = document.getElementById('page-loader');
            setTimeout(() => {
                loader.classList.add('hide');
            }, 600);
        });


        function showBill() {
  document.getElementById("successPopup").style.display = "none";
  document.getElementById("billModal").style.display = "flex";
  generateBill();
}

function generateBill() {

    let orderData = JSON.parse(localStorage.getItem("lastOrder"));

    if (!orderData || !orderData.items || orderData.items.length === 0) {
        document.getElementById("billDetails").innerHTML =
            "<h3>No order found</h3>";
        return;
    }

    let billHTML = "";
    let total = 0;

    let orderId = "QB" + Math.floor(Math.random() * 100000);
    let date = new Date().toLocaleString();

    billHTML += `<p><strong>Order ID:</strong> ${orderId}</p>`;
    billHTML += `<p><strong>Date:</strong> ${date}</p><hr>`;

    orderData.items.forEach(item => {

        let price = Number(item.price);
        let quantity = Number(item.qty);   // ⚠ qty not quantity

        let itemTotal = price * quantity;
        total += itemTotal;

        billHTML += `
            <p>${item.name} x ${quantity} = ₹${itemTotal}</p>
        `;
    });

    billHTML += `<hr>`;
    billHTML += `<h3>Total: ₹${total}</h3>`;
    billHTML += `<p style="text-align:center;">Thank you for ordering with QuickBite ❤️</p>`;

    document.getElementById("billDetails").innerHTML = billHTML;
}




function downloadBill() {

    const orderData = JSON.parse(localStorage.getItem("lastOrder"));

    if (!orderData || !orderData.items) return;

    let total = 0;

    let orderId = "QB" + Math.floor(Math.random() * 100000);
    let date = new Date().toLocaleString();

    let itemsHTML = "";

    orderData.items.forEach(item => {
        let price = Number(item.price);
        let qty = Number(item.qty);
        let itemTotal = price * qty;
        total += itemTotal;

        itemsHTML += `
            <tr>
                <td style="padding:8px;border:1px solid #ddd;">${item.name}</td>
                <td style="padding:8px;border:1px solid #ddd;text-align:center;">${qty}</td>
                <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${price}</td>
                <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${itemTotal}</td>
            </tr>
        `;
    });

    const pdfContainer = document.getElementById("pdfContainer");

    pdfContainer.innerHTML = `
        <div style="padding:30px;font-family:Arial;">

           <h2 style="text-align:center;color:#ff4d4d;margin-bottom:5px;">
    <i class="fas fa-utensils" style="margin-right:8px;"></i>
    QuickBite
</h2>

            <p style="text-align:center;font-size:14px;margin-top:0;">
                Food Delivery Invoice
            </p>

            <hr style="margin:20px 0;">

            <div style="display:flex;justify-content:space-between;font-size:14px;">
                <div>
                    <strong>Invoice No:</strong> ${orderId}<br>
                    <strong>Date:</strong> ${date}
                </div>
                <div style="text-align:right;">
                    <strong>Status:</strong> Paid<br>
                    <strong>Payment Mode:</strong> ${currentPayment.toUpperCase()}
                </div>
            </div>

            <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:14px;">
                <thead style="background:#f5f5f5;">
                    <tr>
                        <th style="padding:8px;border:1px solid #ddd;text-align:left;">Item</th>
                        <th style="padding:8px;border:1px solid #ddd;">Qty</th>
                        <th style="padding:8px;border:1px solid #ddd;text-align:right;">Price</th>
                        <th style="padding:8px;border:1px solid #ddd;text-align:right;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
            </table>

            <div style="text-align:right;margin-top:20px;font-size:16px;">
                <strong>Grand Total: ₹${total}</strong>
            </div>

            <hr style="margin:25px 0;">

            <p style="text-align:center;font-size:13px;color:#555;">
                Thank you for ordering with QuickBite ❤️ <br>
                We hope to serve you again!
            </p>

        </div>
    `;

    pdfContainer.style.display = "block";

    html2pdf()
        .set({
            margin: 10,
            filename: "QuickBite_Invoice.pdf",
            html2canvas: { scale: 2 },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        })
        .from(pdfContainer)
        .save()
        .then(() => {
            pdfContainer.style.display = "none";
        });
}





function goHome() {
    
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}


