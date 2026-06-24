export default function initMobileMenu(){
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLInks = document.querySelectorAll('header nav a');
    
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

        


// remove if click on link

navLInks.forEach(lk =>{
    lk.addEventListener('click', ()=>{
        navMenu.classList.remove('show-menu')
    });
});

}

