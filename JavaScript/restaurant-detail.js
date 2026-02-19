        /* ===== DATABASE ===== */

        const restaurantsData = [
            {
                id: 1,
                name: "Pizza Palace",
                meta: "Italian • 4.8 ⭐ • 25-35 min",
                image: "images/pizza-palaces.jpg",
                menu: [
                    {
                        id: 101,
                        name: "Margherita",
                        type: "Veg",
                        price: 14,
                        image: "images/margherita.jpeg"
                    },
                    {
                        id: 102,
                        name: "Pepperoni",
                        type: "Non-Veg",
                        price: 16,
                        image: "images/pepperoni-pizza.jpeg"
                    }
                ]
            },

            {
                id: 2,
                name: "Burger Heaven",
                meta: "American • 4.6 ⭐ • 20-30 min",
                image: "images/burger-heavens.jpg",
                menu: [
                    {
                        id: 201,
                        name: "Cheese Burger",
                        type: "Non-Veg",
                        price: 11,
                        image: "images/burger.jpeg"
                    },
                    {
                        id: 202,
                        name: "Veg Burger",
                        type: "Veg",
                        price: 9,
                        image: "images/grilled-burger.jpeg"
                    }
                ]
            },

            {
                id: 3,
                name: "Spice Garden",
                meta: "Indian • 4.9 ⭐ • 30-40 min",
                image: "images/urban-kitchens.jpg",
                menu: [
                    {
                        id: 301,
                        name: "Chicken Biryani",
                        type: "Non-Veg",
                        price: 13,
                        image: "images/chicken-biryani.jpeg"
                    },
                    {
                        id: 302,
                        name: "Veg Biryani",
                        type: "Veg",
                        price: 10,
                        image: "images/veg-biryani.jpeg"
                    }
                ]
            },

            {
                id: 4,
                name: "Momo Hub",
                meta: "Tibetan • 4.7 ⭐ • 20-30 min",
                image: "images/momo-hubs.jpg",
                menu: [
                    {
                        id: 401,
                        name: "Chicken Momos",
                        type: "Non-Veg",
                        price: 8,
                        image: "images/momos.jpeg"
                    },
                    {
                        id: 402,
                        name: "Veg Momos",
                        type: "Veg",
                        price: 7,
                        image: "images/steam-momo.jpeg"
                    }
                ]
            },

            {
                id: 5,
                name: "Food Street",
                meta: "Multi Cuisine • 4.5 ⭐ • 25-35 min",
                image: "images/food-streets.jpg",
                menu: [
                    {
                        id: 501,
                        name: "Loaded Pizza",
                        type: "Veg",
                        price: 15,
                        image: "images/margherita.jpeg"
                    },
                    {
                        id: 502,
                        name: "Grilled Burger",
                        type: "Non-Veg",
                        price: 12,
                        image: "images/grilled-burger.jpeg"
                    }
                ]
            },

            {
                id: 6,
                name: "Urban Kitchen",
                meta: "Fast Food • 4.4 ⭐ • 20-25 min",
                image: "images/urban-kitchens.jpg",
                menu: [
                    {
                        id: 601,
                        name: "Classic Burger",
                        type: "Non-Veg",
                        price: 10,
                        image: "images/burger.jpeg"
                    },
                    {
                        id: 602,
                        name: "Veg Delight",
                        type: "Veg",
                        price: 9,
                        image: "images/veg-delight.jpeg"
                    }
                ]
            },

            {
                id: 7,
                name: "Royal Biryani",
                meta: "Hyderabadi • 4.6 ⭐ • 35-45 min",
                image: "images/royal-biryanis.jpg",
                menu: [
                    {
                        id: 701,
                        name: "Royal Chicken Biryani",
                        type: "Non-Veg",
                        price: 14,
                        image: "images/royal-biryanii.jpeg"
                    },
                    {
                        id: 702,
                        name: "Paneer Biryani",
                        type: "Veg",
                        price: 11,
                        image: "images/paneer-biryani.jpeg"
                    }
                ]
            },

            {
                id: 8,
                name: "Momo Express",
                meta: "Asian • 4.5 ⭐ • 20-30 min",
                image: "images/momo-expresses.jpg",
                menu: [
                    {
                        id: 801,
                        name: "Steam Momos",
                        type: "Veg",
                        price: 7,
                        image: "images/steam-momo.jpeg"
                    },
                    {
                        id: 802,
                        name: "Fried Momos",
                        type: "Non-Veg",
                        price: 9,
                        image: "images/fried-momos.jpeg"
                    }
                ]
            }
        ];



        /* ===== GET ID ===== */

        const params = new URLSearchParams(window.location.search);
        const id = Number(params.get("id"));

        const restaurant = restaurantsData.find(r => r.id === id);

        if (!restaurant) {
            document.body.innerHTML = `
        <div style="text-align:center;margin-top:120px;font-family:Poppins">
            <h2>Restaurant Not Found</h2>
            <p>Please go back and select a valid restaurant.</p>
            <a href="restaurants.html" 
               style="display:inline-block;margin-top:20px;
                      padding:10px 20px;
                      background:linear-gradient(135deg,#ff4d4d,#ff6fae);
                      color:white;
                      border-radius:30px;">
                Go Back
            </a>
        </div>
    `;
        }


        /* ===== SET HERO ===== */

        document.getElementById("restaurantName").textContent = restaurant.name;
        document.getElementById("meta").textContent = restaurant.meta;
        document.getElementById("heroSection").style.backgroundImage = `url('${restaurant.image}')`;

        /* ===== STATE ===== */

        let filter = "all";
        let search = "";

        /* ===== RENDER MENU ===== */

        function render() {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    let items = restaurant.menu.filter(item => {
        const matchFilter = filter === "all" || item.type === filter;
        const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    if (items.length === 0) {
        grid.innerHTML = "<p>No items found</p>";
        return;
    }

    items.forEach(item => {

        const typeClass = item.type === "Veg" ? "veg" : "non-veg";
        const btnClass = item.type === "Veg" ? "veg-btn" : "non-veg-btn";

        grid.innerHTML += `
            <div class="food-card ${typeClass}">
                <div class="food-card-inner">
                    <img src="${item.image}">
                    <div class="card-body">
                        <h4>${item.name}</h4>
                        <p class="price">$${item.price}</p>
                        <button class="add-btn ${btnClass}" onclick="addToCart(${item.id}, this)">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}


        /* ===== CART LOGIC (Single Restaurant Lock) ===== */

        function addToCart(id, btn) {

            const item = restaurant.menu.find(p => p.id === id);
            let cartData = JSON.parse(localStorage.getItem("cart")) || null;

            if (
                cartData &&
                Array.isArray(cartData.items) &&
                cartData.items.length > 0 &&
                cartData.restaurantId !== restaurant.id
            ) {
                const confirmReplace = confirm(
                    "You already have items from another restaurant.\nReplace cart?"
                );

                if (!confirmReplace) return;

                localStorage.removeItem("cart");
                cartData = null;
            }


            btn.classList.add("loading");
            btn.innerHTML = "Adding...";

            setTimeout(() => {

                if (!cartData) {
                    cartData = {
                        restaurantId: restaurant.id,
                        items: []
                    };
                }

                const existing = cartData.items.find(i => i.id === id);

                if (existing) {
                    existing.qty++;
                } else {
                    cartData.items.push({ ...item, qty: 1 });
                }

                localStorage.setItem("cart", JSON.stringify(cartData));
                updateCartCount();

                btn.classList.remove("loading");
                btn.innerHTML = "Added ✓";

                setTimeout(() => {
                    btn.innerHTML = "Add to Cart";
                }, 800);

            }, 600);
        }

        function updateCartCount() {
            const cartData = JSON.parse(localStorage.getItem("cart"));
            const countEl = document.getElementById("cart-count");

            if (!cartData || !cartData.items || !Array.isArray(cartData.items)) {
                countEl.style.display = "none";
                return;
            }

            const total = cartData.items.reduce((sum, i) => sum + i.qty, 0);

            if (total > 0) {
                countEl.style.display = "flex";
                countEl.textContent = total;
            } else {
                countEl.style.display = "none";
            }
        }


        function goToCart() {
            window.location.href = "cart.html";
        }



        /* EVENTS */

        document.getElementById("search").addEventListener("input", e => {
            search = e.target.value;
            render();
        });

       document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("active", "veg-active");
        });

        filter = btn.dataset.filter;

        if (filter === "Veg") {
            btn.classList.add("veg-active");
        } else {
            btn.classList.add("active");
        }

        render();
    });
});


        render();
        updateCartCount();


        window.addEventListener("load", function () {
            const loader = document.getElementById("page-loader");
            if (!loader) return;

            setTimeout(() => {
                loader.style.opacity = "0";
                loader.style.visibility = "hidden";

                setTimeout(() => {
                    loader.remove();   // completely remove from DOM
                }, 600);

            }, 400);
        });


