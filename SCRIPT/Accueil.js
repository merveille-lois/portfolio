let btn_hamburger = document.getElementById("hamburger");
let mobileMenu = document.getElementById("menu-mobile");
let allLinks = document.querySelectorAll(".menu-mobile ul li");
btn_hamburger.addEventListener("click", () => {
    mobileMenu.style.marginLeft = 0;
    mobileMenu.classList.toggle("open");
    // mobileMenu.style.marginLeft=0;
    console.log(allLinks);
})
allLinks.forEach((l) => {
    l.addEventListener("click", () => {
        mobileMenu.style.marginLeft = '-100%';
    })
})

/* ===== JAVASCRIPT CARROUSEL GALLERY ===== */
/* Ajoute ce code dans ton fichier JavaScript */

// Variables du carrousel
let currentSlide = 0;
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-item');
const prevButton = document.querySelector('.carousel-button.prev');
const nextButton = document.querySelector('.carousel-button.next');
const indicators = document.querySelectorAll('.indicator-dot');
const currentSlideDisplay = document.querySelector('.current-slide');
const totalSlidesDisplay = document.querySelector('.total-slides');

// Nombre total de slides
const totalSlides = slides.length;
totalSlidesDisplay.textContent = totalSlides;

// Fonction pour aller à un slide spécifique
function goToSlide(slideIndex) {
    // Assurer que l'index est dans les limites
    if (slideIndex < 0) {
        currentSlide = totalSlides - 1;
    } else if (slideIndex >= totalSlides) {
        currentSlide = 0;
    } else {
        currentSlide = slideIndex;
    }

    // Déplacer le track
    const slideWidth = slides[0].offsetWidth + 20; // +20 pour le gap
    track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

    // Mettre à jour les indicateurs
    updateIndicators();

    // Mettre à jour le compteur
    currentSlideDisplay.textContent = currentSlide + 1;
}

// Fonction pour mettre à jour les indicateurs
function updateIndicators() {
    indicators.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Event listeners pour les boutons
prevButton.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
});

nextButton.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
});

// Event listeners pour les indicateurs
indicators.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
    });
});

// Navigation au clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        goToSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
        goToSlide(currentSlide + 1);
    }
});

// Auto-play (optionnel - décommente si tu veux)
/*
let autoplayInterval;

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 5000); // Change de slide toutes les 5 secondes
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

// Démarrer l'autoplay
startAutoplay();

// Arrêter l'autoplay au survol
document.querySelector('.carousel-container').addEventListener('mouseenter', stopAutoplay);
document.querySelector('.carousel-container').addEventListener('mouseleave', startAutoplay);
*/

// Support tactile pour mobile
let touchStartX = 0;
let touchEndX = 0;

const carouselContainer = document.querySelector('.carousel-container');

carouselContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

carouselContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50; // Distance minimale pour déclencher le swipe

    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe vers la gauche
        goToSlide(currentSlide + 1);
    }

    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe vers la droite
        goToSlide(currentSlide - 1);
    }
}

// Gérer le redimensionnement de la fenêtre
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        goToSlide(currentSlide); // Recalculer la position
    }, 250);
});

// Initialisation
goToSlide(0);

// Animation d'apparition au scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 1s ease forwards';
        }
    });
}, observerOptions);

if (document.querySelector('.carousel-wrapper')) {
    observer.observe(document.querySelector('.carousel-wrapper'));
}

// Animation fadeInUp (ajoute dans ton CSS si elle n'existe pas)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Récupère tous les boutons "See More"
const btns = document.querySelectorAll(".btn-more");

btns.forEach(btn => {
    btn.addEventListener("click", () => {

        const description = btn.nextElementSibling;

        // Toggle description
        description.classList.toggle("show");

        // Change button text
        btn.textContent = description.classList.contains("show")
            ? "See Less"
            : "See More";
    });
});

// Ouvrir un popup
document.querySelectorAll(".btn-more").forEach(btn => {
    btn.addEventListener("click", () => {
        const popupID = btn.getAttribute("data-target");
        document.getElementById(popupID).style.display = "flex";
    });
});

// Fermer popup
document.querySelectorAll(".close-popup").forEach(close => {
    close.addEventListener("click", () => {
        close.parentElement.parentElement.style.display = "none";
    });
});

// Fermer en cliquant dehors
document.querySelectorAll(".popup-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            overlay.style.display = "none";
        }
    });
});

// Sélection du bouton
const backToTop = document.getElementById("backToTop");

// Afficher le bouton quand on descend la page
window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};

/* ===== THEME SYSTEM ===== */
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "🌙";
    }
});

/* ===== SYSTÈME DE TRADUCTION FR/EN ===== */
/* Ajoute ce code dans ton fichier Accueil.js */

// Dictionnaire de traductions
const translations = {
    fr: {
        // Menu
        menuHome: "Accueil",
        menuAbout: "À propos",
        menuSkills: "Compétences",
        menuServices: "Services",
        menuProjects: "Projets",
        menuGallery: "Galerie",
        menuContact: "Contact",

        // Hero Section
        heroTitle: "MABOUSSO MEKONTCHOU MERVEILLE LOÏS",
        heroJob: "Développeuse Web",
        heroDescription: "Je suis étudiante à l'Institut Universitaire Saint-Jean Ingénieur de Yaoundé. Je fais Licence 1 en Conception et Développement d'Application pour l'Économie Numérique.",
        btnHire: "Engagez-moi",
        btnTalk: "Discutons",

        // About Section
        aboutTitle: "À propos",
        aboutTitleSpan: "de Moi",
        aboutSubtitle: "Chaque ligne de code que j'écris est une nouvelle façon de résoudre un problème et de donner vie à une idée.",
        personalDetails: "Détails personnels",
        education: "Formation",
        myInterests: "Mes centres d'intérêt",

        // Education
        edu1: "BEPC: Collège Catholique Bilingue Saint-Benoît (2020-2021)",
        edu2: "Probatoire: Collège Mgr François Xavier Vogt (2022-2023)",
        edu3: "Baccalauréat: Collège Mgr François Xavier Vogt (2023-2024)",
        edu4: "Licence 1: Institut Universitaire Saint-Jean Ingénieur (2025-2026)",

        // Interests
        games: "Jeux",
        music: "Musique",
        cinema: "Cinéma",
        travel: "Voyage",
        cooking: "Cuisine",
        prayer: "Prière",

        // Skills Section
        skillsTitle: "Mes",
        skillsTitleSpan: "Compétences",
        skillsSubtitle: "Je développe mes compétences jour après jour, avec patience et détermination. Chaque compétence que je pratique me rapproche de l'excellence.",

        // Services Section
        servicesTitle: "Mes",
        servicesTitleSpan: "Services",
        servicesSubtitle: "Je transforme vos besoins en solutions simples, efficaces et durables.",
        service1Title: "Concepteur",
        service1Short: "Design UX/UI — Création d'interfaces modernes.",
        service1Full: "Le concepteur UX/UI crée des interfaces élégantes, intuitives et centrées sur l'utilisateur. Il analyse les besoins, élabore des wireframes, prototypes, et définit l'identité visuelle d'un produit numérique.",
        service2Title: "Développeur",
        service2Short: "Développement web — Frontend & Backend.",
        service2Full: "Le développeur transforme les maquettes en applications fonctionnelles. Il maîtrise HTML, CSS, JavaScript et les frameworks modernes pour créer des sites rapides, sécurisés et performants.",
        btnMore: "Voir plus",
        btnClose: "Fermer",

        // Projects Section
        projectsTitle: "Mes",
        projectsTitleSpan: "Projets",
        projectsSubtitle: "Chaque projet est une chance de créer quelque chose de meilleur qu'hier.",
        project1Title: "Projet 1",
        project1Desc: "Blog Professionnel",
        project1Full: "Blog dynamique avec gestion des articles, commentaires et panneau administrateur. Interface élégante et facile d'utilisation.",
        project2Title: "Projet 2",
        project2Desc: "Formulaire d'inscription",
        project2Full: "Formulaire moderne avec validation, animations et sécurité renforcée.",
        project3Title: "Projet 3",
        project3Desc: "Site restaurant",
        project3Full: "Site vitrine complet : menu, réservation, galerie photos, horaires, contact. Design attractif et gourmand.",

        // Gallery Section
        galleryTitle: "Ma",
        galleryTitleSpan: "Galerie",
        galleryTitleEnd: "de Projets",
        viewProject: "Voir le projet →",

        // Contact Section
        contactTitle: "Contactez",
        contactTitleSpan: "-moi",
        contactSubtitle: "Connectons-nous et transformons les idées en réalité. La collaboration commence par un simple bonjour.",
        contactFirstName: "Entrez votre prénom",
        contactLastName: "Entrez votre nom",
        contactEmail: "Entrez votre email",
        contactPhone: "Entrez votre numéro",
        contactSubject: "Entrez le sujet",
        contactMessage: "Message",
        btnSend: "Envoyer le message",
        contactWelcome: "BIENVENUE !",
        contactText: "Les grands projets commencent par un simple message. Construisons quelque chose d'incroyable ensemble.",

        //FOOTER SECTION
        footerCopyright: "Loïs Mabousso. Tous droits réservés.",
        footerMadeWith: "Fait avec",
        footerBy: "par Loïs"
    },

    en: {
        // Menu
        menuHome: "Home",
        menuAbout: "About",
        menuSkills: "Skills",
        menuServices: "Services",
        menuProjects: "Projects",
        menuGallery: "Gallery",
        menuContact: "Contact",

        // Hero Section
        heroTitle: "MABOUSSO MEKONTCHOU MERVEILLE LOÏS",
        heroJob: "Web Developer",
        heroDescription: "I am a student at the Saint-Jean Engineering University Institute of Yaoundé. I am in my first year of Bachelor's degree in Design and Development of Applications for the Digital Economy.",
        btnHire: "Hire Me",
        btnTalk: "Let's Talk",

        // About Section
        aboutTitle: "About",
        aboutTitleSpan: "Me",
        aboutSubtitle: "Every line of code I write is a new way to solve a problem and bring an idea to life.",
        personalDetails: "Personal details",
        education: "Education",
        myInterests: "My interests",

        // Education
        edu1: "BEPC: Saint-Benoît Bilingual Catholic College (2020-2021)",
        edu2: "Probatoire: Mgr François Xavier Vogt College (2022-2023)",
        edu3: "Baccalaureate: Mgr François Xavier Vogt College (2023-2024)",
        edu4: "Bachelor's Year 1: Saint-Jean Engineering University Institute (2025-2026)",

        // Interests
        games: "Games",
        music: "Music",
        cinema: "Cinema",
        travel: "Travel",
        cooking: "Cooking",
        prayer: "Prayer",

        // Skills Section
        skillsTitle: "My",
        skillsTitleSpan: "Skills",
        skillsSubtitle: "Growing my skills day by day, with patience and determination. Every skill I practice brings me closer to excellence.",

        // Services Section
        servicesTitle: "My",
        servicesTitleSpan: "Services",
        servicesSubtitle: "I turn your needs into simple, effective, and lasting solutions.",
        service1Title: "Designer",
        service1Short: "UX/UI Design — Creating modern interfaces.",
        service1Full: "The UX/UI designer creates elegant, intuitive, and user-centered interfaces. They analyze needs, develop wireframes, prototypes, and define the visual identity of a digital product.",
        service2Title: "Developer",
        service2Short: "Web Development — Frontend & Backend.",
        service2Full: "The developer transforms mockups into functional applications. They master HTML, CSS, JavaScript and modern frameworks to create fast, secure and high-performance websites.",
        btnMore: "See More",
        btnClose: "Close",

        // Projects Section
        projectsTitle: "My",
        projectsTitleSpan: "Projects",
        projectsSubtitle: "Every project is a chance to create something better than yesterday.",
        project1Title: "Project 1",
        project1Desc: "Professional Blog",
        project1Full: "Dynamic blog with article management, comments and admin panel. Elegant and easy-to-use interface.",
        project2Title: "Project 2",
        project2Desc: "Registration Form",
        project2Full: "Modern form with validation, animations and enhanced security.",
        project3Title: "Project 3",
        project3Desc: "Restaurant Website",
        project3Full: "Complete showcase site: menu, reservation, photo gallery, hours, contact. Attractive and appetizing design.",

        // Gallery Section
        galleryTitle: "My",
        galleryTitleSpan: "Gallery",
        galleryTitleEnd: "of Projects",
        viewProject: "View project →",

        // Contact Section
        contactTitle: "Contact",
        contactTitleSpan: "Me",
        contactSubtitle: "Let's connect and turn ideas into reality. Collaboration begins with a simple hello.",
        contactFirstName: "Enter first name",
        contactLastName: "Enter last name",
        contactEmail: "Enter your email",
        contactPhone: "Enter your number",
        contactSubject: "Enter the subject",
        contactMessage: "Message",
        btnSend: "Send Message",
        contactWelcome: "WELCOME!",
        contactText: "Great projects begin with a simple message. Let's build something amazing together.",

        //footer section
        footerCopyright: "Loïs Mabousso. All rights reserved.",
        footerMadeWith: "Made with",
        footerBy: "by Loïs"
    }
};

// Fonction pour changer la langue
function changeLanguage(lang) {
    // Sauvegarder la langue choisie
    localStorage.setItem('selectedLanguage', lang);

    // Mettre à jour tous les éléments avec data-key
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang][key]) {
            // Pour les inputs placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Mettre à jour le sélecteur de langue
    document.getElementById('langSelect').value = lang;
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function () {
    // Récupérer la langue sauvegardée ou utiliser français par défaut
    const savedLang = localStorage.getItem('selectedLanguage') || 'fr';

    // Appliquer la langue
    changeLanguage(savedLang);

    // Event listener pour le changement de langue
    document.getElementById('langSelect').addEventListener('change', function (e) {
        changeLanguage(e.target.value);
    });
});

// Export pour utilisation dans d'autres fichiers si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, changeLanguage };
}

