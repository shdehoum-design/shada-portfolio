const greeting=document.getElementById("greeting");
greeting.textContent="Hello , Welcome to my portfolio!"
greeting.classList.add("greeting-highlight");
const menuToggle=document.getElementById("menu-toggle");
const navLinks=document.getElementById("main-menu");
menuToggle.addEventListener("click",function(){
navLinks.classList.toggle("active");
menuToggle.setAttribute(
    "aria-expanded",
    navLinks.classList.contains("active")
);
});
navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
//Hero entrance animation
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {
    gsap.from(".hero-text", {
        opacity: 0,
        y: 40,
        duration: 1.6,
        ease: "power3.out"
    });

    gsap.from(".hero-image", {
        opacity: 0,
        x: 60,
        duration: 1.8,
        delay: 0.4,
        ease: "power3.out"
    });
}
gsap.registerPlugin(ScrollTrigger);

if (!prefersReducedMotion) {
    gsap.from(".highlight-card", {
        opacity: 0,
        y: 55,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".about-highlights",
            start: "top 90%",
            toggleActions: "play none none none"
        }
    });
}


const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const whatsappMessage =
        `Hello Shada!\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Subject: ${subject || "Not specified"}\n\n` +
        `Message:\n${message}`;

    const whatsappURL =
        "https://wa.me/218942108139?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
});
