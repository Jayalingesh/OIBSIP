const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

menuBtn.addEventListener('click', () =>{
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
});

mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
}));


const sections = document.querySelectorAll('main .section');
const allNavLinks = document.querySelectorAll('.nav-link');

const setActive = (id) => {
    allNavLinks.forEach(link =>{
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
};

if('IntersectionObserver' in window){
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting)setActive(entry.target.id);
        });
    }, {
        rootMargin: '-40% 0px -55% 0px', threshold: 0
    });
    sections.forEach(sec => observer.observe(sec));
}else{
    setActive('hero');
}