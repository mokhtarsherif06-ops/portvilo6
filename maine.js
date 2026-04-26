const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");

window.onload = () => {
    const user = localStorage.getItem("userData");

    if (!user) {
        loginModal.style.display = "flex";
    } else {
        loginModal.style.display = "none";
    }
};
loginForm.onsubmit = (e) => {
    e.preventDefault();

    const userData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
    };

    localStorage.setItem("userData", JSON.stringify(userData));

    loginModal.style.display = "none";

    alert("Welcome " + userData.name + " ! Your registration was successful.");
};

let nums = document.querySelectorAll(".nums .num");
let section = document.querySelector(".three");

let started = false;

let observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        nums.forEach((num) => startCount(num));
    }
});

observer.observe(document.querySelector(".three"));

function startCount(el) {
    let goal = parseInt(el.dataset.goal);

    let count = setInterval(() => {
        let current = parseInt(el.textContent);

        if (current < goal) {
            el.textContent = current + 1;
        } else {
            el.textContent = goal;
            clearInterval(count);
        }
    }, 3000 / goal);
}

const swiper = new Swiper(".swiper", {
    slidesPerView: 2,
    spaceBetween: 20,
    loop: true,

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    speed: 800,

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 2,
        },
    },
});

(function () {
    var MIN_WIDTH = 577;
    var MAX_WIDTH = 768;
    var navEl = document.querySelector(".nav");
    var navUl = document.querySelector(".nav ul");

    if (!navEl || !navUl) return;

    var overlay = document.createElement("div");
    overlay.className = "nav__mini-overlay";
    document.body.appendChild(overlay);

    var sidebar = document.createElement("nav");
    sidebar.className = "nav__mini-sidebar";
    sidebar.setAttribute("aria-label", "Mobile navigation");

    var closeBtn = document.createElement("button");
    closeBtn.className = "nav__mini-sidebar__close";
    closeBtn.setAttribute("aria-label", "Close menu");
    closeBtn.innerHTML = "&#x2715;";
    sidebar.appendChild(closeBtn);

    var originalLinks = navUl.querySelectorAll("a");
    originalLinks.forEach(function (link) {
        var a = document.createElement("a");
        a.href = link.getAttribute("href") || "#";
        a.textContent = link.textContent;
        sidebar.appendChild(a);
    });

    document.body.appendChild(sidebar);

    var burger = document.createElement("button");
    burger.className = "nav__mini-burger";
    burger.setAttribute("aria-label", "Open navigation");
    burger.setAttribute("aria-expanded", "false");
    burger.innerHTML = "<span></span><span></span><span></span>";
    navEl.appendChild(burger);

    function openMenu() {
        sidebar.classList.add("is-open");
        overlay.classList.add("is-open");
        burger.classList.add("is-open");
        burger.setAttribute("aria-expanded", "true");
        document.body.classList.add("mini-menu-open");
    }

    function closeMenu() {
        sidebar.classList.remove("is-open");
        overlay.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("mini-menu-open");
    }

    burger.addEventListener("click", function () {
        sidebar.classList.contains("is-open") ? closeMenu() : openMenu();
    });

    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);

    sidebar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
    });

    function checkViewport() {
        var w = window.innerWidth;
        if (w >= MIN_WIDTH && w <= MAX_WIDTH) {
            burger.style.display = "flex";
        } else {
            burger.style.display = "none";
            closeMenu();
        }
    }

    checkViewport();
    window.addEventListener("resize", checkViewport);
})();