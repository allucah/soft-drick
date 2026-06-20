const navMenu = document.getElementById('nav-menu'),
        navToggle = document.getElementById('nav-toggle'),
        navClose = document.getElementById('nav-close');

    if(navToggle){
        navToggle.addEventListener('click', ()=>{
            navMenu.classList.add('show-menu')
        })
    }

    if(navClose){
        navClose.addEventListener('click', () =>{
            navMenu.classList.remove('show-menu')
        })
    }

    // show header shadow

const showHeader = () =>{
    const header = document.getElementById('header');
        if(this.scrollY >= 50){
            header.classList.add('shadow-header');
        }else{
            header.classList.remove('shadow-header');
        }
}
window.addEventListener('scroll', showHeader)

// animaton on scroll - <

function AnimatonScroll(selector, className, options = {}) {
    this.elements = document.querySelectorAll(selector);
    this.className = className;
        this.options = {
        threshold: 0.5,
        rootMargin: '0px',
        ...options
    };
    
    this.init();
}

AnimatonScroll.prototype.init = function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(this.className);
                observer.unobserve(entry.target);
            }
        });
    }, this.options);

    this.elements.forEach(el => observer.observe(el));
};

const imageRaveal = new AnimatonScroll('.image-animation', 'imageReveal');
const autoShow = new AnimatonScroll('.text-aniamtion', 'autoShow');
const fadeUpCards = new AnimatonScroll('.fadeUpCards', 'cardAnimation');

// navigation active - <
const sections = document.querySelectorAll('section')
const navLInks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');

// remove if click on link

navLInks.forEach(lk =>{
    lk.addEventListener('click', ()=>{
        navMenu.classList.remove('show-menu')
    });
});

function getHeaderHeigth(){
    return header ? header.offsetHeight : 0;
}

navLInks.forEach(links =>{
    links.addEventListener('click', function(e){
        e.preventDefault();

        const href = this.getAttribute('href');
        if(href.startsWith('#')){
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);

            if(targetSection){
                const headerHeigth = getHeaderHeigth();
                const targetPosition = targetSection.offsetTop - headerHeigth;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});


window.addEventListener('scroll', ()=>{
    const scrollY = window.scrollY;
    const headerHeigth = getHeaderHeigth();
    let currentSection = null;

    sections.forEach(sec =>{
        const offset = sec.offsetTop - headerHeigth - 100; 
        const heigth = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if(scrollY >= offset && scrollY < offset + heigth){
            currentSection = id;
        }
    });
    if(currentSection){
        navLInks.forEach(link => link.classList.remove('active'));
            const correspondingLink = document.querySelector(`header nav a[href="#${currentSection}"]`);
            if(correspondingLink){
                correspondingLink.classList.add('active')
            }
    }
});