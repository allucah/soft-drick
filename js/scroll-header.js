export default function showHeader(){
    const header = document.getElementById('header');
    if (!header) return;
    
    function updateHeader() {
        const isScrolled = window.scrollY >= 50;
        header.dataset.scrolled = isScrolled ? "true" : "false";
    }
    
    window.addEventListener('scroll', updateHeader);
    updateHeader(); 
}