
document.addEventListener("DOMContentLoaded", () => {

    // Elements
    const birthdaySong = document.getElementById("birthdaySong");
    const startButton = document.getElementById("startButton");
    const soundButton = document.getElementById("soundButton");
    const blowButton = document.getElementById("blowButton");
    const fireworksButton = document.getElementById("fireworksButton");
    const wishText = document.getElementById("wishText");

    // Start the celebration and music
    startButton.addEventListener("click", () => {

        birthdaySong.play()
            .then(() => {
                soundButton.textContent = "♫ Pause Music";
            })
            .catch(error => {
                console.log("Music playback failed:", error);
                soundButton.textContent = "♫ Play Music";
            });

        document.getElementById("cakeSection")
            .scrollIntoView({ behavior: "smooth" });
    });

    // Music play and pause
    soundButton.addEventListener("click", () => {

        if (birthdaySong.paused) {

            birthdaySong.play()
                .then(() => {
                    soundButton.textContent = "♫ Pause Music";
                })
                .catch(error => {
                    console.log("Music playback failed:", error);
                });

        } else {

            birthdaySong.pause();
            soundButton.textContent = "♫ Play Music";

        }
    });

    // Update button if song finishes or pauses
    birthdaySong.addEventListener("play", () => {
        soundButton.textContent = "♫ Pause Music";
    });

    birthdaySong.addEventListener("pause", () => {
        soundButton.textContent = "♫ Play Music";
    });


    // Candle animation
    let candlesBlown = false;

    blowButton.addEventListener("click", () => {

        if (candlesBlown) return;

        candlesBlown = true;

        const flames = document.querySelectorAll(".flame");
        const candles = document.querySelectorAll(".candle");

        flames.forEach((flame, index) => {

            setTimeout(() => {

                flame.classList.add("extinguished");

                const smoke = candles[index].querySelector(".smoke");

                if (smoke) {
                    smoke.classList.add("show-smoke");
                }

            }, index * 500);

        });

        wishText.textContent =
            "May all your wishes come true! ✨";

        blowButton.textContent = "Wish Made! ❤️";

        setTimeout(() => {
            createFireworks();
        }, 1800);

        setTimeout(() => {
            document.getElementById("message")
                .scrollIntoView({ behavior: "smooth" });
        }, 3500);

    });


    // Fireworks animation
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    let particles = [];
    let animationFrame;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class FireworkParticle {

        constructor(x, y, color) {

            this.x = x;
            this.y = y;

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 2;

            this.velocityX = Math.cos(angle) * speed;
            this.velocityY = Math.sin(angle) * speed;

            this.alpha = 1;
            this.color = color;
            this.size = Math.random() * 3 + 1;

        }

        update() {

            this.x += this.velocityX;
            this.y += this.velocityY;

            this.velocityY += 0.04;
            this.alpha -= 0.012;

        }

        draw() {

            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = 1;

        }

    }

    function createFireworks() {

        const colors = [
            "#ff4f9a",
            "#ffd700",
            "#ffffff",
            "#a66cff",
            "#ff8c42"
        ];

        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height * 0.55);

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 70; i++) {
            particles.push(
                new FireworkParticle(x, y, color)
            );
        }

    }

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {

            particle.update();
            particle.draw();

            if (particle.alpha <= 0) {
                particles.splice(index, 1);
            }

        });

        animationFrame = requestAnimationFrame(animateFireworks);

    }

    animateFireworks();


    // Celebrate again button
    fireworksButton.addEventListener("click", () => {

        for (let i = 0; i < 5; i++) {

            setTimeout(() => {
                createFireworks();
            }, i * 400);

        }

    });


    // Floating decorative particles
    const particleContainer = document.getElementById("particles");

    const decorations = ["✦", "♡", "✨", "✧"];

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.className = "floating-particle";

        particle.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 10 + "s";
        particle.style.animationDuration =
            Math.random() * 10 + 8 + "s";

        particleContainer.appendChild(particle);

    }


    // Fade in sections when they appear
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

});
