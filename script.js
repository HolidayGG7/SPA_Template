const toggleBtn = document.querySelector(".hamburger");
const mobileMenu = document.querySelector("#mobile-menu");

toggleBtn.addEventListener("click", ()=>{
    toggleBtn.classList.toggle("open");
    mobileMenu.classList.toggle("open");

})


const mobileMenuLinks = document.querySelectorAll(".mobile-menu a");

mobileMenuLinks.forEach(link =>{
    link.addEventListener("click", ()=>{
        mobileMenuLinks.forEach(link => link.classList.remove("active"));
        link.classList.add("active");
    });
});