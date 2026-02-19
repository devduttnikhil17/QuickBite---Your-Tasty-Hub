
        // Navigation
        const navbar = document.getElementById('navbar');
        const mobileToggle = document.getElementById('mobile-toggle');
        const navMenu = document.getElementById('nav-menu');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.querySelector('i').classList.toggle('fa-bars');
            mobileToggle.querySelector('i').classList.toggle('fa-times');
        });

        // Carousel
        const carouselItems = document.querySelectorAll('.carousel-item');
        const indicators = document.querySelectorAll('.carousel-indicators span');
        let currentIndex = 0;

        function updateCarousel() {
            carouselItems.forEach(item => item.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));

            carouselItems[currentIndex].classList.add('active');
            indicators[currentIndex].classList.add('active');
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % carouselItems.length;
            updateCarousel();
        }

        // Auto slide every 4 seconds
        setInterval(nextSlide, 4000);

        // Indicator click event
        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                currentIndex = parseInt(indicator.getAttribute('data-index'));
                updateCarousel();
            });
        });

        // Scroll reveal animation
        function revealElements() {
            const elements = document.querySelectorAll('.reveal');

            elements.forEach(element => {
                const windowHeight = window.innerHeight;
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;

                if (elementTop < windowHeight - elementVisible) {
                    element.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', revealElements);
        window.addEventListener('load', revealElements);



        window.addEventListener('load', () => {
            const loader = document.getElementById('page-loader');

            // minimum visible time for premium feel
            setTimeout(() => {
                loader.classList.add('hide');
            }, 600);
        });

        function updateCartBadge() {
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            const total = cart.reduce((sum, item) => sum + item.qty, 0);

            const badge = document.getElementById("cart-count");

            if (total > 0) {
                badge.style.display = "flex";
                badge.textContent = total;
            } else {
                badge.style.display = "none";
            }
        }

        document.addEventListener("DOMContentLoaded", updateCartBadge);

        window.addEventListener("DOMContentLoaded", () => {

            const authArea = document.getElementById("authArea");
            const user = localStorage.getItem("quickbite_user");

            if (user) {
                authArea.innerHTML = `
            <div class="profile-icon" onclick="openProfile()">
                <i class="fas fa-user"></i>
            </div>
        `;
            }

        });

        function openProfile() {
            // For now simple dropdown behaviour
            if (confirm("Logout from QuickBite?")) {
                localStorage.removeItem("quickbite_user");
                location.reload();
            }
        }


