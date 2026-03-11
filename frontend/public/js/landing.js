// smooth scroll

function scrollToSection(id){

document.getElementById(id).scrollIntoView({
behavior:"smooth"
})

}


// navbar scroll effect

window.addEventListener("scroll",()=>{

const nav=document.getElementById("navbar")

if(window.scrollY>50){

nav.style.background="#162419"

}else{

nav.style.background="#1b2b20"

}

})



// gallery slider

const images=[

"/assets/casa.jpg",
"/assets/hero-main.jpg",
"/assets/churrasqueira.jpg",
"/assets/flaflu.jpg",
"/assets/fogueira.jpg",
"/assets/futmesa.jpg",
"/assets/galpao.jpg",
"/assets/volei.jpg"

]

let current=0

const galleryImage=document.getElementById("galleryImage")

function nextImage(){

current=(current+1)%images.length

galleryImage.src=images[current]

}

function prevImage(){

current=(current-1+images.length)%images.length

galleryImage.src=images[current]

}


// auto slide

setInterval(nextImage,5000)

// menu da nav no mobile

const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

menuToggle.addEventListener("click", () => {

navLinks.classList.toggle("open")

})

// animações

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible")

}

})

},{
threshold:0.2
})

document.querySelectorAll(".fade-in-up").forEach(el=>{
observer.observe(el)
})