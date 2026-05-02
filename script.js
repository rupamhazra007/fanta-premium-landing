if (history.scrollRestoration) { history.scrollRestoration = "manual"; }
window.scrollTo(0, 0);

const menuIcon = document.getElementById("menu-icon");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("close-btn");
const sidebarLinks = sidebar.querySelectorAll("a");

menuIcon.addEventListener("click", () => sidebar.classList.add("active"));
closeBtn.addEventListener("click", () => sidebar.classList.remove("active"));
sidebarLinks.forEach(link => link.addEventListener("click", () => sidebar.classList.remove("active")));

gsap.registerPlugin(ScrollTrigger);

gsap.set("#fanta", { top: "50vh", left: "50vw", xPercent: -50, yPercent: -50, height: "70vh" });
gsap.set("#orange-top", { top: "25vh", left: "38vw", xPercent: -50, yPercent: -50, height: "30vh" });
gsap.set("#orange-bottom", { top: "78vh", left: "58vw", xPercent: -50, yPercent: -50, height: "25vh" });
gsap.set("#leaf-left", { top: "25vh", left: "15vw", xPercent: -50, yPercent: -50, height: "25vh", rotation: -15 });
gsap.set("#leaf-right", { top: "85vh", left: "85vw", xPercent: -50, yPercent: -50, height: "25vh", rotation: -20 });
gsap.set("#palm-leaf", { top: "15vh", left: "90vw", xPercent: -50, yPercent: -50, height: "40vh" });
gsap.set("#coke", { top: "150vh", left: "-5vw", xPercent: -50, yPercent: -50, height: "45vh", opacity: 0 });
gsap.set("#pepsi", { top: "150vh", left: "105vw", xPercent: -50, yPercent: -50, height: "45vh", opacity: 0 });

let loadTl = gsap.timeline();
loadTl.from("#fanta", { y: "-150vh", duration: 1.5, ease: "expo.out" })
      .from("#orange-top, #orange-bottom", { y: "-150vh", duration: 1.5, ease: "expo.out" }, "-=1.2")
      .from("#leaf-left, #leaf-right, #palm-leaf", { y: "-150vh", duration: 1.5, ease: "expo.out", stagger: 0.15 }, "-=1.3")
      .from(".bg-text", { opacity: 0, scale: 0.8, duration: 1.2, ease: "power2.out" }, "-=1.2");

var tl = gsap.timeline({ scrollTrigger: { trigger: ".section-two", start: "0% 95%", end: "70% 50%", scrub: 1 } });
tl.to("#fanta", { top: "150vh", left: "25vw", height: "60vh", rotation: -10, ease: "power1.inOut" }, "sync")
  .to("#orange-top", { top: "160vh", left: "40vw", height: "20vh", rotation: 45, ease: "power1.inOut" }, "sync")
  .to("#orange-bottom", { top: "170vh", left: "45vw", height: "15vh", rotation: -30, ease: "power1.inOut" }, "sync")
  .to("#leaf-left", { top: "130vh", left: "80vw", height: "15vh", rotation: 180, ease: "power1.inOut" }, "sync")
  .to("#leaf-right, #palm-leaf", { opacity: 0, y: "-20vh", ease: "power1.inOut" }, "sync");

var tl2 = gsap.timeline({ scrollTrigger: { trigger: ".section-three", start: "0% 95%", end: "40% 50%", scrub: 1 } });
tl2.to("#fanta", { top: "235vh", left: "50vw", height: "42vh", rotation: 0, ease: "power1.inOut" }, "cans")
   .to("#coke", { top: "235vh", left: "22vw", height: "42vh", rotation: 360, opacity: 1, ease: "power1.inOut" }, "cans")   
   .to("#pepsi", { top: "235vh", left: "78vw", height: "42vh", rotation: -360, opacity: 1, ease: "power1.inOut" }, "cans") 
   .to("#orange-top, #orange-bottom, #leaf-left", { opacity: 0, scale: 0.5, ease: "power1.inOut" }, "cans"); 

// --------------------------------------------------------
// Contact Section Animation (Smooth Slide-in, NO 3D)
// --------------------------------------------------------
var contactTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".section-four",
        start: "10% 80%",
        toggleActions: "play none none reverse"
    }
});

contactTl.from(".section-four .two-left", { x: "-10vw", opacity: 0, duration: 1, ease: "power2.out" })
         .from(".section-four .two-right", { x: "10vw", opacity: 0, duration: 1, ease: "power2.out" }, "-=0.8");
// --------------------------------------------------------
// 🚀 Footer Animation (Final Premium Touch)
// --------------------------------------------------------
var footerTl = gsap.timeline({
    scrollTrigger: {
        trigger: "footer",
        start: "top 95%", // যখন ফুটার স্ক্রিনের নিচে দেখা যাবে
        toggleActions: "play none none reverse"
    }
});

footerTl.from("#dev-text", { 
    y: 50, 
    opacity: 0, 
    duration: 1.5, 
    ease: "expo.out" 
})
.from("#loc-text", { 
    opacity: 0, 
    letterSpacing: "30px", // অক্ষরগুলো ধীরে ধীরে কাছাকাছি আসবে
    duration: 1.8, 
    ease: "power2.out" 
}, "-=1");