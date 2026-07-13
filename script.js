// ==============================
// NEXORA - SCRIPT.JS
// ==============================

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior: 'smooth'
            });
    });
});

// Navbar shadow on scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        header.style.boxShadow = "0 5px 20px rgba(0,245,255,.25)";

    }else{

        header.style.boxShadow = "none";

    }

});

// Fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:.15
});

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(50px)";
    section.style.transition="1s";

    observer.observe(section);

});

// Counter Animation
const counters=document.querySelectorAll(".stat-box h1");

const speed=200;

counters.forEach(counter=>{

const update=()=>{

const target=counter.innerText.replace(/\D/g,'');

const count=+counter.getAttribute("data-count") || 0;

const increment=Math.ceil(target/speed);

if(count<target){

counter.setAttribute("data-count",count+increment);

counter.innerText=(count+increment)+counter.innerText.replace(/[0-9]/g,'');

requestAnimationFrame(update);

}else{

counter.innerText=counter.innerText;

}

}

update();

});