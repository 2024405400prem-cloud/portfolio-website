// Welcome Message

window.onload = function () {

    setTimeout(function () {

        alert("🌸 Welcome to Prem Solanki's Portfolio!");

    }, 500);

};


// Contact Button

const buttons = document.querySelectorAll("button");

buttons.forEach(function(button){

button.addEventListener("click",function(){

alert("✨ Thank you for visiting my portfolio!\n\nFeel free to connect with me.");

});

});


// Fade Animation While Scrolling

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});


// Change Navbar on Scroll

window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="rgba(255,255,255,0.95)";

header.style.boxShadow="0 5px 20px rgba(0,0,0,0.15)";

}

else{

header.style.background="rgba(255,255,255,0.8)";

header.style.boxShadow="0 5px 20px rgba(0,0,0,0.08)";

}

});


// Console Message

console.log("Portfolio Designed by Prem Solanki 🌸");