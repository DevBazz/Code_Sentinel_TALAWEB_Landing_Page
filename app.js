let menu = document.querySelector("#nav-prt2 i")
let fullMenu = document.querySelector("#full-scr-menu");
let click = 0;

menu.addEventListener("click", ()=>{

if(click==0){
    fullMenu.style.top = "0%";
    document.querySelector("#nav-h3").style.color = "#232025"; 
    document.querySelector("#nav-prt2 h3").style.color = "#232025"; 
    document.querySelector("#nav-prt2 i").style.color = "#232025"; 
    click = 1;
}
else{
    fullMenu.style.top = "-100%";
    document.querySelector("#nav-h3").style.color = "#d5cdc4"; 
    document.querySelector("#nav-prt2 h3").style.color = "#d5cdc4"; 
    document.querySelector("#nav-prt2 i").style.color = "#d5cdc4"; 
    click = 0;

}
 
})

let tl = gsap.timeline();
tl.from("#navbar",{
   y:-50,
   duration:.6,
   opacity:0
}).from("#frt-page h1", {
    y:60,
    duration:.6,
    opacity:0,
    
}).from("#frt-page h2", {
    y:60,
    duration:.5,
    opacity:0,
}).from("#frt-page p", {
    y:60,
    duration:.5,
    opacity:0,
})

gsap.to(".a", {
    scale: 1.12, // Noticeable scale effect for testing
    duration:1,
    scrollTrigger: {
        trigger: ".a",
        scroller: "body", // Ensure body is the scroller
        start: "top 80%", // Adjust start position for testing
        scrub: 5, // Smooth scrubbing
    }
});

gsap.from("#sec-page h2", {
    rotateX: "-70deg",
    opacity:0,
    y:50,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-page h2",
        scroller: "body",
        start:"top 80%",
        end: "top 60%",
        scrub: 4
    }

})

gsap.from(".remaining-space h2", {
 y:100,
 duration:.5,
 opacity:0,
 scrollTrigger:{
    trigger:".remaining-space h2",
    scroller: "body",
    scrub:4,
    end:"top 50%",
}
})

gsap.from(".remaining-space h4", {
    y:100,
    duration:.5,
    delay:.5,
    opacity:0,
    scrollTrigger:{
       trigger:".remaining-space h2",
       scroller: "body",
       scrub:4
   }
   })

gsap.to(".remaining-space img", {
    rotation:360,
    duration:2,
    repeat: -1,
    ease: "linear",
    scrollTrigger:{
        trigger:".remaining-space img",
        scroller: "body",
        end:"top 80%",
    }
})

gsap.from(".six-page h3", {
    y: 80,
    opacity: 0,
    duration: 0.5,
    ease: "power1.inOut",
    scrollTrigger: {
        trigger: ".six-page",
        scroller: "body",
        scrub: 3,
        start: "top 70%",
        end: "top 85%",
    },
});

let h1Slider1 = document.querySelectorAll(".slider1-of-h1 h1");
let h1Slider2 = document.querySelectorAll(".slider2-of-h1 h1");



h1Slider1.forEach(function(e){
    gsap.to(e,{
        transform: "translateX(100%)",
        duration:.4,
        scrollTrigger:{
            trigger:"#sev-page",
            scroller:"body",
            scrub:4
        }
    })
})

h1Slider2.forEach(function(e){
    gsap.to(e,{
        transform: "translateX(-100%)",
        duration:.4,
        scrollTrigger:{
            trigger:"#sev-page",
            scroller:"body",
            scrub:4
        }
    })
})

gsap.from("#eight-page h3", {
    y:80,
    opacity:0,
    duration:.5,
    ease: "power1.inOut",
    scrollTrigger:{
    trigger:"#eight-page",
    scroller:"body",
    scrub:3,
    start:"top 70%",
    end:"top 85%"
   }
})

gsap.from(".options", {
    y:80,
    opacity:0,
    duration:.2,
    ease: "power1.inOut",
    scrollTrigger:{
    trigger:".options",
    scroller:"body",
    scrub:3,
    start:"top 85%",
    end:"top 90%"
   }
})


document.querySelector(".yes").addEventListener("mousemove", (dets)=>{
    document.querySelector(".img-container1 img").style.opacity = 1;
    document.querySelector(".img-container1 img").style.left = `${dets.x - 150}px`;
    document.querySelector(".img-container1 img").style.top = `${dets.y- 100}px`;
})

document.querySelector(".yes").addEventListener("mouseleave", ()=>{
    document.querySelector(".img-container1 img").style.opacity = 0;

})

document.querySelector(".no").addEventListener("mousemove", (dets)=>{
    document.querySelector(".img-container2 img").style.opacity = 1;
    document.querySelector(".img-container2 img").style.left = `${dets.x-1000}px`;
    document.querySelector(".img-container2 img").style.top = `${dets.y-100}px`;
})


document.querySelector(".no").addEventListener("mouseleave", ()=>{
    document.querySelector(".img-container2 img").style.opacity = 0;
})


const products = document.querySelectorAll(".product-div");

  products.forEach((product) => {
    const img = product.querySelector("img");

    // smoother mouse-followers
    const toX = gsap.quickTo(img, "x", { duration: 0.18, ease: "power3.out" });
    const toY = gsap.quickTo(img, "y", { duration: 0.18, ease: "power3.out" });

    product.addEventListener("mouseenter", () => {
      gsap.to(img, { autoAlpha: 1, scale: 1, rotate: 10, duration: 0.3, ease: "power3.out" });
    });

    product.addEventListener("mousemove", (e) => {
      toX(e.clientX);
      toY(e.clientY);
    });

    product.addEventListener("mouseleave", () => {
      gsap.to(img, { autoAlpha: 0, scale: 0.9, rotate: -8, duration: 0.25, ease: "power2.out" });
    });
  });

  gsap.from(".first-row img, .sec-row img", {
    y: 30,
    duration: 1,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".first-row",  // animation starts when first-row hits viewport
      start: "top 70%",     // adjust as needed
    }
  });