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


const translations = {
    en: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",

        greeting: "Hello, Welcome to my portfolio!",
        heroRole: "Software Developer",
        heroDescription: "I build creative solutions through code and technology",
        projectsButton: "View My Projects",
        cvButton: "Download My CV",
        firstName: "Shada",
        lastName: "Dehoum",

        aboutLabel: "Get To Know Me",
        aboutHeading: "About",
        meHeading: "Me",
        aboutDescription: "I'm a Software Engineering graduate passionate about building meaningful digital solutions. I enjoy exploring software development, mobile applications, and artificial intelligence, turning ideas into practical experiences through code.",

        highlight1Title: "Software Engineering",
        highlight1Text: "Graduate",
        highlight2Title: "Web Development",
        highlight2Text: "Websites & Web Applications",
        highlight3Title: "Mobile Development",
        highlight3Text: "Mobile Applications",
        highlight4Title: "Software Systems & AI",
        highlight4Text: "Systems & Intelligent Solutions",
        skillsSubtitle: "What I Know",
skillsHeading: "My Skills",
skillsDescription: "Technologies and tools I use to build digital solutions.",

frontendTitle: "Frontend Development",
backendTitle: "Backend Development",
mobileTitle: "Mobile Development",
aiTitle: "AI & Databases",
projectsSubtitle: "My Work",
projectsHeading: "Featured Projects",
projectsDescription: "A selection of projects that reflect my skills, experience and passion for development.",

myRole: "My Role:",

plantCategory: "Graduation Project",
plantDescription: "An AI-powered mobile application designed to detect date palm leaf diseases through image classification and monitor tree health.",
plantRole: "Mobile App Development, AI Model Development and Flask Integration.",

medCategory: "Samsung Course Project",
medDescription: "An AI-based project designed to analyze retinal images and classify diabetic retinopathy into four severity grades.",
medRole: "Data Preprocessing as part of a collaborative team project.",

studyCategory: "Mobile Application",
studyDescription: "A mobile application that helps students organize their subjects, track study sessions, and monitor their learning progress through statistics.",
studyRole: "Mobile Application Development.",

trainingCategory: "Web Development",
trainingTitle: "Training Center Website & System",
trainingDescription: "A web-based solution developed for a training center to present its services and support its administrative operations.",
trainingRole: "Website Development and System Implementation.",
journeyHeading: "My Journey",
journeyDescription: "My learning path and professional growth.",

educationLabel: "Education",
educationTitle: "Software Engineering Graduate",
educationDescription: "Graduated in Software Engineering, building a strong foundation in programming and software development.",

graduationLabel: "Graduation Project",
graduationDescription: "Developed a mobile application using Flutter, integrated with a Machine Learning model through Python and Flask.",

trainingLabel: "Training Project",
trainingDescription: "Participated in a team project focused on diabetic retinopathy classification, contributing to data preprocessing.",

presentLabel: "Present",
growthTitle: "Continuous Growth",
growthDescription: "Expanding my skills through personal projects, exploring new technologies, and building meaningful software solutions.",
contactHeading: "Let's Connect",
contactDescription: "Have a project or an opportunity in mind? I'd love to hear from you.",
contactSubtitle: "Get in Touch",
contactTitle: "Let's build something meaningful together.",
contactText: "I'm open to discussing software development opportunities, collaborations, and creative ideas. Feel free to reach out!",

githubText: "View my projects",
linkedinText: "Let's connect professionally",

formHeading: "Send Me a Message",
nameLabel: "Your Name",
emailLabel: "Your Email",
subjectLabel: "Subject",
messageLabel: "Message",
namePlaceholder: "Enter your name",
emailPlaceholder: "Enter your email",
subjectPlaceholder: "What is this about?",
messagePlaceholder: "Write your message here...",
sendButton: "Send Message",
footerText: "Building meaningful digital experiences through code.",
footerEmail: "Email",
footerCopyright: "© 2026 Shada Dehoum. All rights reserved.",
footerMade: "Made with",
footerAndCode: "and code.",
imageLabel: "CREATIVE DEVELOPER",
    },

    ar: {
        home: "الرئيسية",
        about: "من أنا",
        skills: "مهاراتي",
        projects: "مشاريعي",
        contact: "تواصل معي",

        greeting: "مرحباً، أهلاً بك في معرض أعمالي!",
        heroRole: "مطورة برمجيات",
        heroDescription: "أبني حلولاً إبداعية باستخدام البرمجة والتكنولوجيا",
        projectsButton: "استعرض مشاريعي",
        cvButton: "تحميل سيرتي الذاتية",
        firstName: "شذى",
        lastName: "ديهوم",

        aboutLabel: "تعرّف عليّ",
        aboutHeading: "من",
        meHeading: "أنا",
        aboutDescription: "أنا خريجة هندسة البرمجيات، شغوفة ببناء حلول رقمية ذات قيمة. أستمتع باستكشاف تطوير البرمجيات وتطبيقات الهاتف والذكاء الاصطناعي، وتحويل الأفكار إلى تجارب عملية من خلال البرمجة.",

        highlight1Title: "هندسة البرمجيات",
        highlight1Text: "خريجة",
        highlight2Title: "تطوير الويب",
        highlight2Text: "المواقع وتطبيقات الويب",
        highlight3Title: "تطوير تطبيقات الهاتف",
        highlight3Text: "تطبيقات الهواتف الذكية",
        highlight4Title: "الأنظمة البرمجية والذكاء الاصطناعي",
        highlight4Text: "أنظمة وحلول ذكية",
        skillsSubtitle: "ما الذي أتقنه",
skillsHeading: "مهاراتي",
skillsDescription: "التقنيات والأدوات التي أستخدمها لبناء الحلول الرقمية.",

frontendTitle: "تطوير الواجهات الأمامية",
backendTitle: "تطوير الواجهات الخلفية",
mobileTitle: "تطوير تطبيقات الهاتف",
aiTitle: "الذكاء الاصطناعي وقواعد البيانات",
projectsSubtitle: "أعمالي",
projectsHeading: "أبرز مشاريعي",
projectsDescription: "مجموعة من المشاريع التي تعكس مهاراتي وخبرتي وشغفي بتطوير البرمجيات.",

myRole: "دوري في المشروع:",

plantCategory: "مشروع التخرج",
plantDescription: "تطبيق ذكي للهواتف المحمولة يستخدم الذكاء الاصطناعي للكشف عن أمراض أوراق النخيل من خلال تصنيف الصور ومتابعة صحة الأشجار.",
plantRole: "تطوير تطبيق الهاتف، وتطوير نموذج الذكاء الاصطناعي، وربطه باستخدام Flask.",

medCategory: "مشروع دورة سامسونج",
medDescription: "مشروع يعتمد على الذكاء الاصطناعي لتحليل صور شبكية العين وتصنيف اعتلال الشبكية السكري إلى أربع درجات حسب شدة الحالة.",
medRole: "معالجة البيانات ضمن فريق عمل مشترك.",

studyCategory: "تطبيق للهواتف المحمولة",
studyDescription: "تطبيق يساعد الطلاب على تنظيم المواد الدراسية وتتبع جلسات المذاكرة ومتابعة تقدمهم التعليمي من خلال الإحصائيات.",
studyRole: "تطوير تطبيق الهاتف المحمول.",

trainingCategory: "تطوير الويب",
trainingTitle: "موقع ونظام مركز تدريب",
trainingDescription: "حل إلكتروني لمركز تدريب، يهدف إلى عرض خدماته ودعم عملياته الإدارية.",
trainingRole: "تطوير الموقع وتنفيذ النظام.",
journeyHeading: "رحلتي",
journeyDescription: "مسيرتي التعليمية وتطوري المهني.",

educationLabel: "التعليم",
educationTitle: "خريجة هندسة البرمجيات",
educationDescription: "تخرجت في تخصص هندسة البرمجيات، واكتسبت أساساً قوياً في البرمجة وتطوير الأنظمة البرمجية.",

graduationLabel: "مشروع التخرج",
graduationDescription: "طورت تطبيقاً للهواتف المحمولة باستخدام Flutter، وربطته بنموذج تعلم آلي باستخدام Python وFlask.",

trainingLabel: "مشروع تدريبي",
trainingDescription: "شاركت في مشروع جماعي يركز على تصنيف اعتلال الشبكية السكري، وساهمت في معالجة البيانات.",

presentLabel: "حالياً",
growthTitle: "التطور المستمر",
growthDescription: "أعمل على تطوير مهاراتي من خلال المشاريع الشخصية، واستكشاف تقنيات جديدة، وبناء حلول برمجية ذات قيمة.",
contactHeading: "لنتواصل معاً",
contactDescription: "هل لديك مشروع أو فرصة عمل؟ يسعدني التواصل معك.",
contactSubtitle: "تواصل معي",
contactTitle: "لنبنِ معاً شيئاً ذا قيمة.",
contactText: "أنا منفتحة على فرص العمل في مجال تطوير البرمجيات والتعاون في المشاريع والأفكار الإبداعية. لا تتردد في التواصل معي!",

githubText: "استعرض مشاريعي",
linkedinText: "لنتواصل مهنياً",

formHeading: "أرسل لي رسالة",
nameLabel: "اسمك",
emailLabel: "بريدك الإلكتروني",
subjectLabel: "الموضوع",
messageLabel: "الرسالة",
namePlaceholder: "اكتب اسمك",
emailPlaceholder: "اكتب بريدك الإلكتروني",
subjectPlaceholder: "ما موضوع رسالتك؟",
messagePlaceholder: "اكتب رسالتك هنا...",
sendButton: "إرسال الرسالة",
footerText: "أبني تجارب رقمية ذات قيمة من خلال البرمجة.",





    }
};


const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("language") || "en";

function setLanguage(language) {

    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }

    });

    languageToggle.textContent = language === "en" ? "AR" : "EN";

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    localStorage.setItem("language", language);
}
languageToggle.addEventListener("click", function() {

    const newLanguage = currentLanguage === "en" ? "ar" : "en";

    currentLanguage = newLanguage;
    localStorage.setItem("language", currentLanguage);

    setLanguage(currentLanguage);

});
setLanguage(currentLanguage);
