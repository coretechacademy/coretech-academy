// ===========================
// LOADING SCREEN
// ===========================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 600);

});


// ===========================
// MOBILE MENU
// ===========================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.className = "fas fa-times";
    } else {
        menuBtn.className = "fas fa-bars";
    }

});


// ===========================
// DARK MODE
// ===========================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.className="fas fa-sun";

    }else{

        themeBtn.className="fas fa-moon";

    }

});


// ===========================
// COUNTER
// ===========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.dataset.target;

        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    }

    updateCounter();

});


// ===========================
// TESTIMONIAL SLIDER
// ===========================

const testimonials = [

{
quote:"CoreTech Academy changed my career. Highly recommended!",
author:"Ahmed Ali"
},

{
quote:"The Graphic Design course was practical and professional.",
author:"Amina Hassan"
},

{
quote:"Excellent instructors and modern learning environment.",
author:"Mohamed Yusuf"
},

{
quote:"I learned computer skills from zero to advanced.",
author:"Fadumo Osman"
}

];

let current = 0;

const quote = document.getElementById("quote");
const author = document.getElementById("author");

function changeTestimonial(){

    current++;

    if(current >= testimonials.length){

        current = 0;

    }

    quote.style.opacity = "0";
    author.style.opacity = "0";

    quote.style.transform = "translateY(20px)";
    author.style.transform = "translateY(20px)";

    setTimeout(() => {

        quote.innerText = testimonials[current].quote;
        author.innerText = testimonials[current].author;

        quote.style.opacity = "1";
        author.style.opacity = "1";

        quote.style.transform = "translateY(0)";
        author.style.transform = "translateY(0)";

    },300);

}

setInterval(changeTestimonial,4000);


// ===========================
// SCROLL ANIMATION
// ===========================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card,.feature,.about-image,.about-text,.gallery img,.testimonial-box").forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});


// ===========================
// BACK TO TOP
// ===========================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===========================
// CONTACT FORM
// ===========================

const form=document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you for contacting CoreTech Academy.");

form.reset();

});


// ===========================
// ACTIVE MENU
// ===========================

const sections=document.querySelectorAll("section");
const links=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let currentSection="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.clientHeight;

if(pageYOffset>=top){

currentSection=section.getAttribute("id");

}

});

links.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+currentSection){

link.classList.add("active");

}

});

});


// ===========================
// GALLERY ZOOM
// ===========================

const galleryImages=document.querySelectorAll(".gallery img");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.left="0";
overlay.style.top="0";
overlay.style.width="100%";
overlay.style.height="100%";
overlay.style.background="rgba(0,0,0,.9)";
overlay.style.display="flex";
overlay.style.alignItems="center";
overlay.style.justifyContent="center";
overlay.style.zIndex="9999";

const image=document.createElement("img");

image.src=img.src;
image.style.maxWidth="90%";
image.style.maxHeight="90%";
image.style.borderRadius="15px";

overlay.appendChild(image);

overlay.onclick=()=>{

overlay.remove();

};

document.body.appendChild(overlay);

});

});