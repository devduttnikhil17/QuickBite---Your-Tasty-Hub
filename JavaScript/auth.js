         function toggleForm(type) {
            const login = document.getElementById("loginForm");
            const signup = document.getElementById("signupForm");
            const subtitle = document.getElementById("subtitle");

            if (type === "signup") {
                login.classList.add("hidden");
                signup.classList.remove("hidden");
                subtitle.textContent = "Create your QuickBite account";
            } else {
                signup.classList.add("hidden");
                login.classList.remove("hidden");
                subtitle.textContent = "Welcome back! Login to continue";
            }
        }

        window.addEventListener("load", () => {
            setTimeout(() => {
                document.getElementById("pageLoader").style.display = "none";
            }, 400);
        });

        document.getElementById("loginForm").addEventListener("submit", function (e) {
            e.preventDefault();

            const btn = this.querySelector(".btn");
            btn.innerHTML = "Logging in...";
            btn.disabled = true;

            setTimeout(() => {
                localStorage.setItem("quickbite_user", "loggedin");
                window.location.href = "index.html";
            }, 1000);
        });

        window.addEventListener("DOMContentLoaded", () => {
            const user = localStorage.getItem("quickbite_user");
            const loginBtn = document.querySelector(".nav-btn");

            if (user) {
                loginBtn.textContent = "Logout";
                loginBtn.onclick = function () {
                    localStorage.removeItem("quickbite_user");
                    location.reload();
                };
            }
        });
