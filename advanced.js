javascript
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1️⃣ SCROLL PROGRESS BAR
    ===================================== */

    const progressBar = document.createElement("div");

    progressBar.style.position = "fixed";
    progressBar.style.top = "0";
    progressBar.style.left = "0";
    progressBar.style.height = "4px";
    progressBar.style.background = "linear-gradient(90deg,#2563eb,#60a5fa)";
    progressBar.style.width = "0%";
    progressBar.style.zIndex = "5000";
    progressBar.style.transition = "0.2s";

    document.body.appendChild(progressBar);

    window.addEventListener("scroll", () => {

        const scrollTop =
            document.documentElement.scrollTop;

        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const scrollPercent =
            (scrollTop / height) * 100;

        progressBar.style.width =
            scrollPercent + "%";
    });




    /* =====================================
       2️⃣ BACK TO TOP BUTTON
    ===================================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.style.position = "fixed";
    topBtn.style.bottom = "30px";
    topBtn.style.right = "30px";
    topBtn.style.width = "50px";
    topBtn.style.height = "50px";
    topBtn.style.borderRadius = "50%";
    topBtn.style.border = "none";
    topBtn.style.background = "#2563eb";
    topBtn.style.color = "white";
    topBtn.style.fontSize = "20px";
    topBtn.style.cursor = "pointer";
    topBtn.style.display = "none";
    topBtn.style.zIndex = "3000";
    topBtn.style.boxShadow =
        "0 10px 25px rgba(37,99,235,0.4)";
    topBtn.style.transition = "0.3s";

    document.body.appendChild(topBtn);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            topBtn.style.display = "block";
            topBtn.style.opacity = "1";

        } else {

            topBtn.style.opacity = "0";

            setTimeout(() => {

                if (window.scrollY <= 300) {
                    topBtn.style.display = "none";
                }

            }, 300);
        }
    });

    topBtn.addEventListener("mouseenter", () => {

        topBtn.style.transform = "scale(1.1)";
    });

    topBtn.addEventListener("mouseleave", () => {

        topBtn.style.transform = "scale(1)";
    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });




    /* =====================================
       3️⃣ DARK / LIGHT MODE TOGGLE
    ===================================== */

    const toggle = document.createElement("button");

    toggle.innerHTML = "🌙";

    toggle.style.position = "fixed";
    toggle.style.bottom = "30px";
    toggle.style.left = "30px";
    toggle.style.width = "50px";
    toggle.style.height = "50px";
    toggle.style.borderRadius = "50%";
    toggle.style.border = "none";
    toggle.style.background = "#1e293b";
    toggle.style.color = "white";
    toggle.style.fontSize = "18px";
    toggle.style.cursor = "pointer";
    toggle.style.zIndex = "3000";
    toggle.style.boxShadow =
        "0 10px 25px rgba(0,0,0,0.3)";
    toggle.style.transition = "0.3s";

    document.body.appendChild(toggle);

    // LOAD SAVED THEME

    if (localStorage.getItem("theme") === "light") {

        document.body.classList.add("light-mode");

        toggle.innerHTML = "☀️";
    }

    toggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (
            document.body.classList.contains("light-mode")
        ) {

            localStorage.setItem("theme", "light");

            toggle.innerHTML = "☀️";

        } else {

            localStorage.setItem("theme", "dark");

            toggle.innerHTML = "🌙";
        }
    });




    /* =====================================
       4️⃣ ACTIVE NAVIGATION LINK
    ===================================== */

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.clientHeight;

            if (
                pageYOffset >= sectionTop
            ) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href")
                .includes(current)
            ) {

                link.classList.add("active");
            }
        });
    });




    /* =====================================
       5️⃣ SMOOTH FADE-IN ANIMATION
    ===================================== */

    const revealElements =
        document.querySelectorAll(
            ".project-card, .glass"
        );

    function revealOnScroll() {

        revealElements.forEach(el => {

            const windowHeight =
                window.innerHeight;

            const revealTop =
                el.getBoundingClientRect().top;

            if (revealTop < windowHeight - 100) {

                el.style.opacity = "1";
                el.style.transform =
                    "translateY(0px)";
            }
        });
    }

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform =
            "translateY(40px)";
        el.style.transition =
            "all 0.8s ease";
    });

    window.addEventListener(
        "scroll",
        revealOnScroll
    );

    revealOnScroll();




    /* =====================================
       6️⃣ BUTTON RIPPLE EFFECT
    ===================================== */

    const buttons =
        document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener(
            "mouseenter",
            () => {

                button.style.transform =
                    "translateY(-4px)";
            });

        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "translateY(0px)";
            });
    });




    /* =====================================
       7️⃣ PARTICLES JS
    ===================================== */

    if (typeof particlesJS !== "undefined") {

        particlesJS("particles-js", {

            particles: {

                number: {
                    value: 70
                },

                size: {
                    value: 3
                },

                move: {
                    speed: 2
                },

                line_linked: {
                    enable: true,
                    opacity: 0.2
                }
            }
        });
    }




    /* =====================================
       8️⃣ SAFE EMAILJS
    ===================================== */

    if (typeof emailjs !== "undefined") {

        try {

            emailjs.init("YOUR_PUBLIC_KEY");

        } catch (e) {

            console.log(
                "EmailJS not configured."
            );
        }

        const form =
            document.getElementById(
                "contact-form"
            );

        if (form) {

            form.addEventListener(
                "submit",
                function (e) {

                    e.preventDefault();

                    emailjs.sendForm(
                        "YOUR_SERVICE_ID",
                        "YOUR_TEMPLATE_ID",
                        this
                    )

                    .then(() => {

                        alert(
                            "Message Sent Successfully!"
                        );
                    })

                    .catch(() => {

                        alert(
                            "Failed to send message."
                        );
                    });
                });
        }
    }




    /* =====================================
       9️⃣ CONSOLE MESSAGE
    ===================================== */

    console.log(
        "Portfolio Loaded Successfully 🚀"
    );

});

