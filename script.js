/*======================================================
                    LOADER
======================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }, 1200);

});


/*======================================================
                TYPING EFFECT
======================================================*/

const roles = [

    "Systems Engineer",
    "Big Data Engineer",
    "Databricks Developer",
    "PySpark Developer",
    "Full Stack Developer",
    "SQL Developer"

];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typingElement.textContent =
            currentRole.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 110);

}

typeEffect();


/*======================================================
                    NAVBAR
======================================================*/

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 60) {

        navbar.classList.add("sticky");

    }

    else {

        navbar.classList.remove("sticky");

    }

});


/*======================================================
            ACTIVE NAVIGATION
======================================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (

            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight

        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") ===
            "#" + currentSection

        ) {

            link.classList.add("active");

        }

    });

});


/*======================================================
                SMOOTH SCROLL
======================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (!target) return;

        target.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    });

});


/*======================================================
            MOBILE MENU (Future Ready)
======================================================*/

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector("nav ul");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

        menuBtn.classList.toggle("active");

    });

}


/*======================================================
            CLOSE MENU AFTER CLICK
======================================================*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navMenu) {

            navMenu.classList.remove("show");

        }

        if (menuBtn) {

            menuBtn.classList.remove("active");

        }

    });

});
/*======================================================
                SCROLL REVEAL
======================================================*/

const revealElements = document.querySelectorAll(

    ".skill-card, .project-card, .experience-card, .timeline-item, .certificate-card, .stat, .about-content, .about-image"
    
    );
    
    const observer = new IntersectionObserver((entries)=>{
    
        entries.forEach(entry=>{
    
            if(entry.isIntersecting){
    
                entry.target.classList.add("show");
    
            }
    
        });
    
    },{
    
        threshold:0.15
    
    });
    
    revealElements.forEach(item=>{
    
        observer.observe(item);
    
    });
    
    
    /*======================================================
                    COUNTER ANIMATION
    ======================================================*/
    
    const counters = document.querySelectorAll(".stat h2");
    
    let counterStarted = false;
    
    function animateCounters(){
    
        if(counterStarted) return;
    
        const aboutSection = document.querySelector("#about");
    
        if(!aboutSection) return;
    
        const sectionTop = aboutSection.getBoundingClientRect().top;
    
        if(sectionTop < window.innerHeight-100){
    
            counterStarted = true;
    
            counters.forEach(counter=>{
    
                const finalText = counter.innerText;
    
                const target = parseFloat(finalText);
    
                if(isNaN(target)) return;
    
                let count = 0;
    
                const increment = target/60;
    
                const timer = setInterval(()=>{
    
                    count += increment;
    
                    if(count>=target){
    
                        counter.innerText = finalText;
    
                        clearInterval(timer);
    
                    }
    
                    else{
    
                        if(finalText.includes(".")){
    
                            counter.innerText = count.toFixed(1);
    
                        }
    
                        else{
    
                            counter.innerText = Math.floor(count);
    
                        }
    
                    }
    
                },25);
    
            });
    
        }
    
    }
    
    window.addEventListener("scroll",animateCounters);
    
    
    /*======================================================
                SCROLL TO TOP BUTTON
    ======================================================*/
    
    const scrollTopBtn=document.createElement("button");
    
    scrollTopBtn.id="scrollTop";
    
    scrollTopBtn.innerHTML="↑";
    
    document.body.appendChild(scrollTopBtn);
    
    window.addEventListener("scroll",()=>{
    
        if(window.scrollY>500){
    
            scrollTopBtn.classList.add("show");
    
        }
    
        else{
    
            scrollTopBtn.classList.remove("show");
    
        }
    
    });
    
    scrollTopBtn.addEventListener("click",()=>{
    
        window.scrollTo({
    
            top:0,
    
            behavior:"smooth"
    
        });
    
    });
    
    
    /*======================================================
                SCROLL PROGRESS BAR
    ======================================================*/
    
    const progressBar=document.createElement("div");
    
    progressBar.id="progressBar";
    
    document.body.appendChild(progressBar);
    
    window.addEventListener("scroll",()=>{
    
        const scrollTop=window.scrollY;
    
        const docHeight=document.documentElement.scrollHeight-window.innerHeight;
    
        const progress=(scrollTop/docHeight)*100;
    
        progressBar.style.width=progress+"%";
    
    });
    
    
    /*======================================================
            PARALLAX EFFECT (Hero Image)
    ======================================================*/
    
    const heroImage=document.querySelector(".home-image img");
    
    window.addEventListener("scroll",()=>{
    
        if(heroImage){
    
            heroImage.style.transform=
    
            `translateY(${window.scrollY*0.08}px)`;
    
        }
    
    });
    
    
    /*======================================================
            PROJECT CARD HOVER EFFECT
    ======================================================*/
    
    const projectCards=document.querySelectorAll(".project-card");
    
    projectCards.forEach(card=>{
    
        card.addEventListener("mouseenter",()=>{
    
            card.style.transform="translateY(-10px) scale(1.02)";
    
        });
    
        card.addEventListener("mouseleave",()=>{
    
            card.style.transform="translateY(0) scale(1)";
    
        });
    
    });
    /*======================================================
            CERTIFICATE FLIP CARD
======================================================*/

const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach(card => {

    card.addEventListener("click", () => {

        const inner = card.querySelector(".flip-card-inner");

        inner.classList.toggle("active");

    });

});


/*======================================================
            PROFILE FLOAT ANIMATION
======================================================*/

const profileImage = document.querySelector(".home-image img");

if(profileImage){

    profileImage.classList.add("float");

}


/*======================================================
            SKILL CARD TILT EFFECT
======================================================*/

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateX=((y-rect.height/2)/15);

        const rotateY=((rect.width/2-x)/15);

        card.style.transform=

        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=

        "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});


/*======================================================
            PROJECT CARD ANIMATION
======================================================*/

const projects=document.querySelectorAll(".project-card");

projects.forEach(project=>{

    project.addEventListener("mouseenter",()=>{

        project.style.transform="translateY(-12px)";

    });

    project.addEventListener("mouseleave",()=>{

        project.style.transform="translateY(0)";

    });

});


/*======================================================
            BUTTON RIPPLE EFFECT
======================================================*/

const buttons=document.querySelectorAll(".btn,.btn2,.project-btn");

buttons.forEach(btn=>{

    btn.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=diameter+"px";

        circle.style.height=diameter+"px";

        circle.style.left=(e.offsetX-diameter/2)+"px";

        circle.style.top=(e.offsetY-diameter/2)+"px";

        circle.classList.add("ripple");

        const ripple=this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});


/*======================================================
            FOOTER YEAR
======================================================*/

const footerYear=document.getElementById("year");

if(footerYear){

    footerYear.textContent=new Date().getFullYear();

}


/*======================================================
        ACTIVE NAV ON PAGE LOAD
======================================================*/

window.dispatchEvent(new Event("scroll"));


/*======================================================
        PREVENT IMAGE DRAGGING
======================================================*/

document.querySelectorAll("img").forEach(img=>{

    img.setAttribute("draggable","false");

});


/*======================================================
        DISABLE RIGHT CLICK (OPTIONAL)
======================================================*/

/*

document.addEventListener("contextmenu",(e)=>{

    e.preventDefault();

});

*/


/*======================================================
            CONSOLE MESSAGE
======================================================*/

console.clear();

console.log(

"%c👋 Welcome Recruiter!",

"font-size:28px;color:#6366f1;font-weight:bold;"

);

console.log(

"%cThank you for visiting my portfolio.",

"font-size:16px;color:#38bdf8;"

);

console.log(

"%cDesigned & Developed by Sambangi Venkata Sai Poojitha",

"font-size:15px;color:#10b981;"

);

console.log(

"%cTech Stack: HTML • CSS • JavaScript",

"font-size:14px;color:#f59e0b;"

);


/*======================================================
            PAGE LOADED
======================================================*/

console.log("Portfolio Loaded Successfully 🚀");