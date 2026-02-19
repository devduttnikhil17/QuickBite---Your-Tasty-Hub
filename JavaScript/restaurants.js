         const params = new URLSearchParams(window.location.search);
        const selectedCategory = params.get("category");
        const restaurants = [
            { id: 1, n: "Pizza Palace", r: 4.8, t: ["Pizza"], i: "images/pizza-palace.jpeg" },
            { id: 2, n: "Burger Heaven", r: 4.6, t: ["Burger"], i: "images/burger-heaven.jpeg" },
            { id: 3, n: "Spice Garden", r: 4.9, t: ["Biryani"], i: "images/spice-garden.jpeg" },
            { id: 4, n: "Momo Hub", r: 4.7, t: ["Momos"], i: "images/momo-hub.jpeg" },
            { id: 5, n: "Food Street", r: 4.5, t: ["Pizza", "Burger"], i: "images/food-street.jpeg" },
            { id: 6, n: "Urban Kitchen", r: 4.4, t: ["Burger"], i: "images/urban-kitchen.jpeg" },
            { id: 7, n: "Royal Biryani", r: 4.6, t: ["Biryani"], i: "images/royal-biryani.jpeg" },
            { id: 8, n: "Momo Express", r: 4.5, t: ["Momos"], i: "images/momo-express.jpeg" }
        ];

        let activeList = [...restaurants];

        function render(list) {
            const grid = document.getElementById("grid");
            grid.innerHTML = "";
            list.forEach(r => {
                grid.innerHTML += `
<div class="card" onclick="openRestaurant(${r.id})">
    <div class="card-inner">
        <img src="${r.i}" alt="${r.n}">
        <div class="card-body">
            <div class="card-title">${r.n}</div>
            <div class="rating">⭐ ${r.r}</div>
            <div class="tags">
                ${r.t.map(x => `<span class="tag">${x}</span>`).join("")}
            </div>
        </div>
    </div>
</div>`;
            });
        }

        function applySearch() {
            const query = document.getElementById("search").value.toLowerCase().trim();
            if (query === "") { render(activeList); return; }
            const filtered = activeList.filter(r =>
                r.n.toLowerCase().includes(query) ||
                r.t.some(tag => tag.toLowerCase().includes(query))
            );
            render(filtered);
        }

        function applyFilter(category, btn) {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            if (category === "All") {
                activeList = [...restaurants];
            } else {
                activeList = restaurants.filter(r =>
                    r.t.map(x => x.toLowerCase()).includes(category.toLowerCase())
                );
            }
            document.getElementById("search").value = "";
            render(activeList);
        }

        render(activeList);

        /* 🔥 FIXED REDIRECT */
        function openRestaurant(id) {
            window.location.href = `restaurant-detail.html?id=${id}`;
        }

        window.addEventListener('load', () => {
            const loader = document.getElementById('page-loader');

            // minimum visible time for premium feel
            setTimeout(() => {
                loader.classList.add('hide');
            }, 600);
        });
