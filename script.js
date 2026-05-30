javascript id="s6w0wd"
document.addEventListener("DOMContentLoaded", () => {

    /* ===================================
       AOS INITIALIZE
    =================================== */

    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });




    /* ===================================
       TYPING EFFECT
    =================================== */

    const roles = [

        "Software Engineer",
        "Java Developer",
        "Python Developer",
        "Web Developer",
        "AI Enthusiast"

    ];

    let roleIndex = 0;
    let charIndex = 0;

    const typingElement =
        document.getElementById("typing");

    function typeText() {

        if (!typingElement) return;

        if (
            charIndex <
            roles[roleIndex].length
        ) {

            typingElement.innerHTML +=
                roles[roleIndex].charAt(charIndex);

            charIndex++;

            setTimeout(typeText, 80);

        } else {

            setTimeout(eraseText, 1500);
        }
    }

    function eraseText() {

        if (charIndex > 0) {

            typingElement.innerHTML =
                roles[roleIndex].substring(
                    0,
                    charIndex - 1
                );

            charIndex--;

            setTimeout(eraseText, 40);

        } else {

            roleIndex++;

            if (
                roleIndex >= roles.length
            ) {

                roleIndex = 0;
            }

            setTimeout(typeText, 300);
        }
    }

    typeText();




    /* ===================================
       ACTIVE NAVIGATION
    =================================== */

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(
            ".nav-links a"
        );

    window.addEventListener(
        "scroll",
        () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 200;

            if (
                window.scrollY >= sectionTop
            ) {

                current =
                    section.getAttribute("id");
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




    /* ===================================
       SCROLL PROGRESS BAR
    =================================== */

    const progressBar =
        document.createElement("div");

    progressBar.style.position = "fixed";
    progressBar.style.top = "0";
    progressBar.style.left = "0";
    progressBar.style.height = "4px";
    progressBar.style.width = "0%";

    progressBar.style.background =
        "linear-gradient(90deg,#2563eb,#60a5fa)";

    progressBar.style.zIndex = "9999";

    document.body.appendChild(progressBar);

    window.addEventListener(
        "scroll",
        () => {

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




    /* ===================================
       BACK TO TOP BUTTON
    =================================== */

    const topBtn =
        document.createElement("button");

    topBtn.innerHTML =
        '<i class="fas fa-arrow-up"></i>';

    topBtn.classList.add("top-btn");

    document.body.appendChild(topBtn);

    window.addEventListener(
        "scroll",
        () => {

        if (window.scrollY > 300) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");
        }

    });

    topBtn.addEventListener(
        "click",
        () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });




    /* ===================================
       DARK MODE TOGGLE
    =================================== */

    const themeBtn =
        document.createElement("button");

    themeBtn.innerHTML =
        '<i class="fas fa-moon"></i>';

    themeBtn.classList.add("theme-btn");

    document.body.appendChild(themeBtn);

    // LOAD SAVED THEME

    if (
        localStorage.getItem("theme")
        === "light"
    ) {

        document.body.classList.add("light-mode");

        themeBtn.innerHTML =
            '<i class="fas fa-sun"></i>';
    }

    themeBtn.addEventListener(
        "click",
        () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            localStorage.setItem(
                "theme",
                "light"
            );

            themeBtn.innerHTML =
                '<i class="fas fa-sun"></i>';

        } else {

            localStorage.setItem(
                "theme",
                "dark"
            );

            themeBtn.innerHTML =
                '<i class="fas fa-moon"></i>';
        }

    });




    /* ===================================
       REVEAL ANIMATION
    =================================== */

    const revealElements =
        document.querySelectorAll(
            ".project-card, .glass"
        );

    function reveal() {

        revealElements.forEach(el => {

            const windowHeight =
                window.innerHeight;

            const revealTop =
                el.getBoundingClientRect().top;

            if (
                revealTop < windowHeight - 100
            ) {

                el.style.opacity = "1";

                el.style.transform =
                    "translateY(0)";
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
        reveal
    );

    reveal();




    /* ===================================
       PARTICLES JS
    =================================== */

    if (
        typeof particlesJS !== "undefined"
    ) {

        particlesJS("particles-js", {

            particles: {

                number: {
                    value: 70
                },

                color: {
                    value: "#60a5fa"
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.5
                },

                size: {
                    value: 3
                },

                line_linked: {

                    enable: true,

                    distance: 150,

                    color: "#60a5fa",

                    opacity: 0.2,

                    width: 1
                },

                move: {

                    enable: true,

                    speed: 2
                }
            }
        });
    }




    /* ===================================
       CONSOLE MESSAGE
    =================================== */

    console.log(
        "Portfolio Loaded Successfully 🚀"
    );

});

