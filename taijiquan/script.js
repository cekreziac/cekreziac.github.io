// Block right-click
document.addEventListener('contextmenu', event => event.preventDefault());

// Block common developer tool keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Block F12
    if (event.keyCode === 123) {
        event.preventDefault();
    }
    // Block Ctrl+U (View Source) and Ctrl+Shift+I (Inspect Element)
    if (event.ctrlKey && (event.shiftKey && event.keyCode === 73 || event.keyCode === 85)) {
        event.preventDefault();
    }
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Replace these contact details before publishing.
const BUSINESS = {
  whatsapp: '355676927227', // International format, digits only.
  email: 'taichi.albania@gmail.com'
};
document.getElementById('whatsapp-link').href = `https://wa.me/${BUSINESS.whatsapp}`;
document.getElementById('email-link').href = `mailto:${BUSINESS.email}`;
// document.getElementById('email-link').textContent = BUSINESS.email;

const translations = {
  sq: {
    'top-left':'TIRANË · SHQIPËRI',
    'top-right':'TRADITË · EKUILIBËR · HARMONI',
    'nav-about':'Taijiquan',
    'nav-training':'Stërvitja',
    'nav-instructor':'Instruktori',
    'nav-gallery':'Galeria',
    'nav-join':'Bashkohu',
    'hero-eyebrow':'ARTI I LËVIZJES SË NDËRGJEGJSHME',
    'hero-title':'Qetësi në mendje.<br><em>Forcë në lëvizje.</em>',
    'hero-copy':'Zbuloni Taijiquan — një praktikë tradicionale që bashkon lëvizjen, frymëmarrjen dhe përqendrimin. Në Tiranë dhe online.',
    'hero-button':'Zbulo stërvitjen','hero-link':'Çfarë është Taijiquan?',
    'hero-note':'Lëviz ngadalë. Përjeto më shumë.',
    'kicker-journey':'RRUGËTIMI','intro-eyebrow':'MË SHUMË SE NJË STËRVITJE',
    'intro-title':'Një art i lashtë.<br><em>Një praktikë për jetën.</em>',
    'intro-p1':'Taijiquan (Tai Chi Chuan) është një art tradicional kinez që ndërthur lëvizje të buta e të kontrolluara, qëndrimin, frymëmarrjen dhe vëmendjen.',
    'intro-p2':'Përmes praktikës së rregullt, zhvillojmë koordinimin, ekuilibrin, përqendrimin dhe një marrëdhënie më të vetëdijshme me trupin.',
    'intro-link':'Njihuni me mënyrën tonë të stërvitjes','principle1-title':'Ekuilibër',
    'principle1-copy':'Gjej qëndrueshmëri dhe kontroll në çdo lëvizje.','principle2-title':'Vëmendje',
    'principle2-copy':'Praktiko me qetësi, prani dhe përqendrim.','principle3-title':'Vazhdimësi',
    'principle3-copy':'Përparimi vjen përmes durimit dhe praktikës.',
    'kicker-training':'STËRVITJA',
    'training-eyebrow':'FILLONI KU JENI',
    'training-title':'Hap pas hapi.<br><em>Në ritmin tuaj.</em>',
    'training-copy':'Pavarësisht nëse jeni fillestar apo praktikues me përvojë, mund të gjeni një mënyrë të përshtatshme për të zhvilluar praktikën tuaj.',
    'level1-title':'Fillestarë',
    'level1-copy':'Njohja me parimet, qëndrimin dhe lëvizjet bazë.',
    'level2-title':'Praktikë e vazhdueshme',
    'level2-copy':'Zhvillimi i formave, koordinimit dhe rrjedhshmërisë.',
    'level3-title':'Stile të ndryshme',
    'level3-copy':'Eksploroni qasje dhe stile të ndryshme të Taijiquan.',
    'inperson-title':'Mësim fizik',
    'inperson-copy':'Seanca në Tiranë, në një ambient të përshtatshëm për praktikë.',
    'online-title':'Mësim online',
    'online-copy':'Praktikoni nga kudo, me udhëzim në distancë.',
    'training-cta':'Pyet për oraret',
    'kicker-instructor':'UDHËHEQJA',
    'instructor-caption':'PRAKTIKË · PËRKUSHTIM · TRADITË',
    'instructor-eyebrow':'NJIHUNI ME INSTRUKTORIN',
    'instructor-title':'Udhëzim me<br><em>përkushtim.</em>',
    'instructor-placeholder':'<strong>Arber Cekrezi</strong> — këtu do të prezantohet përvoja, formimi dhe filozofia personale e mësimdhënies.',
    'instructor-note':'<em> Certifikimet</em><ol style="list-style-type: decimal;"><li>Wudang apprentice</li><li>Qigong Practitioner</li></ol>Ky seksion do të plotësohet me biografinë, vitet e praktikës, mësuesit, certifikimet dhe stilet e Taijiquan që udhëheq instruktori.',
    'instructor-link':'Kontakto instruktorin',
    'quote':'Qetësia nuk është mungesë lëvizjeje.<br>Është prani brenda çdo lëvizjeje.',
    'quote-caption':'FILOZOFIA E PRAKTIKËS','kicker-gallery':'NË PRAKTIKË',
    'gallery-title':'Momente nga<br><em>rrugëtimi ynë.</em>',
    'gallery-copy':"Çdo seancë është një mundësi për të mësuar, për t'u përmirësuar dhe për të qenë i pranishëm.",
    'gallery1':'01 / QETËSI','gallery2':'02 / LËVIZJE','gallery3':'03 / HARMONI',
    'kicker-contact':'HAPI I PARË',
    'contact-eyebrow':'FILLONI RRUGËTIMIN TUAJ',
    'contact-title':'Gati për të<br><em>filluar?</em>',
    'contact-copy':'Na shkruani për të mësuar më shumë rreth seancave në Tiranë, mësimit online, orareve dhe regjistrimit.',
    'contact-button':'Na kontaktoni në WhatsApp',
    'where-label':'KU NA GJENI','where-copy':'Tiranë, Shqipëri · Gjithashtu online',
    'schedule-label':'ORARET','schedule-copy':'Na kontaktoni për oraret aktuale të stërvitjes.',
    'social-label':'RRJETET SOCIALE','footer-tagline':'Një praktikë. Një rrugëtim. Një mënyrë jetese.',
    'back-top':'KTHEHU LART ↑','copyright':'Të gjitha të drejtat e rezervuara.'
  },
  en: {
    'top-left':'TIRANA · ALBANIA',
    'top-right':'TRADITION · BALANCE · HARMONY',
    'nav-about':'Taijiquan','nav-training':'Training',
    'nav-instructor':'Instructor','nav-gallery':'Gallery',
    'nav-join':'Join us',
    'hero-eyebrow':'THE ART OF MINDFUL MOVEMENT',
    'hero-title':'Calm in the mind.<br><em>Strength in motion.</em>',
    'hero-copy':'Discover Taijiquan — a traditional practice bringing together movement, breathing and focus. In Tirana and online.',
    'hero-button':'Explore training',
    'hero-link':'What is Taijiquan?',
    'hero-note':'Move slowly. Experience more.',
    'kicker-journey':'THE JOURNEY',
    'intro-eyebrow':'MORE THAN A WORKOUT',
    'intro-title':'An ancient art.<br><em>A practice for life.</em>',
    'intro-p1':'Taijiquan (Tai Chi Chuan) is a traditional Chinese art combining gentle, controlled movements, posture, breathing and awareness.',
    'intro-p2':'Through regular practice, we develop coordination, balance, concentration and a more mindful relationship with the body.',
    'intro-link':'Discover our approach to training',
    'principle1-title':'Balance',
    'principle1-copy':'Find stability and control in every movement.',
    'principle2-title':'Awareness','principle2-copy':'Practice with calmness, presence and focus.',
    'principle3-title':'Consistency','principle3-copy':'Progress comes through patience and practice.',
    'kicker-training':'TRAINING',
    'training-eyebrow':'START WHERE YOU ARE',
    'training-title':'Step by step.<br><em>At your own pace.</em>',
    'training-copy':'Whether you are a complete beginner or an experienced practitioner, find a welcoming way to develop your practice.',
    'level1-title':'Beginners',
    'level1-copy':'Learn the principles, posture and fundamental movements.',
    'level2-title':'Ongoing practice','level2-copy':'Develop forms, coordination and fluidity.',
    'level3-title':'Multiple styles','level3-copy':'Explore different approaches and styles of Taijiquan.',
    'inperson-title':'In-person classes','inperson-copy':'Join sessions in Tirana in a welcoming space for practice.',
    'online-title':'Online classes',
    'online-copy':'Practice from anywhere with remote instruction.',
    'training-cta':'Ask about the schedule',
    'kicker-instructor':'GUIDANCE',
    'instructor-caption':'PRACTICE · DEDICATION · TRADITION',
    'instructor-eyebrow':'MEET THE INSTRUCTOR',
    'instructor-title':'Guidance with<br><em>dedication.</em>',
    'instructor-placeholder':'<strong>Arber Cekrezi</strong> — this section will introduce the instructor’s experience, background and teaching philosophy.',
    'instructor-note':'<em> Certifications</em><ol style="list-style-type: decimal;"><li>Wudang apprentice</li><li>Qigong Practitioner</li></ol>This section will be completed with a biography, years of practice, teachers, qualifications and the Taijiquan styles taught.',
    'instructor-link':'Contact the instructor',
    'quote':'Stillness is not the absence of movement.<br>It is presence within every movement.',
    'quote-caption':'THE PHILOSOPHY OF PRACTICE',
    'kicker-gallery':'IN PRACTICE',
    'gallery-title':'Moments from<br><em>our journey.</em>','gallery-copy':'Every session is an opportunity to learn, improve and be present.',
    'gallery1':'01 / STILLNESS','gallery2':'02 / MOVEMENT','gallery3':'03 / HARMONY',
    'kicker-contact':'YOUR FIRST STEP',
    'contact-eyebrow':'BEGIN YOUR JOURNEY',
    'contact-title':'Ready to<br><em>begin?</em>',
    'contact-copy':'Get in touch to learn more about in-person sessions in Tirana, online classes, schedules and registration.',
    'contact-button':'Contact us on WhatsApp',
    'where-label':'FIND US',
    'where-copy':'Tirana, Albania · Online worldwide','schedule-label':'SCHEDULE',
    'schedule-copy':'Contact us for current class times.',
    'social-label':'FOLLOW US',
    'footer-tagline':'One practice. One journey. A way of life.',
    'back-top':'BACK TO TOP ↑','copyright':'All rights reserved.'
  }
};
let currentLanguage = 'sq';
const languageButton = document.querySelector('.language-toggle');
languageButton.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'sq' ? 'en' : 'sq';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (value !== undefined) element.innerHTML = value;
  });
  languageButton.textContent = currentLanguage === 'sq' ? 'EN' : 'SQ';
  languageButton.setAttribute('aria-label', currentLanguage === 'sq' ? 'Switch to English' : 'Kalo në shqip');
});


// =====================================
// LOGIN & REGISTER MODAL
// =====================================

const authModal = document.getElementById("auth-modal");
const authClose = document.querySelector(".auth-close");
const authTabs = document.querySelectorAll("[data-auth-tab]");
const authForms = document.querySelectorAll(".auth-form");
const authMessage = document.getElementById("auth-message");

let previousFocus = null;

// OPEN MODAL
document.querySelectorAll("[data-open-auth]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        previousFocus = link;

        authModal.hidden = false;
        document.body.style.overflow = "hidden";

        showAuthForm("login");

        document.getElementById("login-email").focus();
    });
});

// CLOSE MODAL
function closeAuthModal() {
    authModal.hidden = true;
    document.body.style.overflow = "";

    if (previousFocus) {
        previousFocus.focus();
    }
}

authClose.addEventListener("click", closeAuthModal);

// CLOSE WHEN CLICKING OUTSIDE THE CARD
authModal.addEventListener("click", event => {
    if (event.target === authModal) {
        closeAuthModal();
    }
});

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !authModal.hidden) {
        closeAuthModal();
    }
});

// SWITCH BETWEEN LOGIN AND REGISTER
function showAuthForm(formName) {

    authForms.forEach(form => {
        form.hidden = form.id !== `${formName}-form`;
    });

    authTabs.forEach(tab => {
        const isActive = tab.dataset.authTab === formName;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
    });

    authMessage.textContent = "";
}

// TAB BUTTONS
authTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        showAuthForm(tab.dataset.authTab);
    });
});

// SWITCH LINKS INSIDE THE FORMS
document.querySelectorAll("[data-switch-auth]").forEach(button => {
    button.addEventListener("click", () => {
        showAuthForm(button.dataset.switchAuth);
    });
});

// REGISTER FORM
document.getElementById("register-form").addEventListener("submit", event => {
    event.preventDefault();

    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm").value;

    if (password !== confirmPassword) {
        authMessage.textContent = "Passwords do not match.";
        return;
    }

    authMessage.textContent =
        "Registration form is ready. Connect an authentication service to create your account.";
});

// LOGIN FORM
document.getElementById("login-form").addEventListener("submit", event => {
    event.preventDefault();

    authMessage.textContent =
        "Login form is ready. Connect an authentication service to sign in.";
});
