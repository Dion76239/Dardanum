const images= [
    "fotot/flamuri.jpg",
    "fotot/UQK.jpg",
    "fotot/albanian.jpg",
    "fotot/PlisiA.png",
];
let index=0;
const slideImage=document.getElementById("slideImage");
setInterval(()=>{
    slideImage.classList.add("fade-out");
    setTimeout(()=>{
        index=(index+1)%images.length;
        slideImage.src=images[index];
        slideImage.classList.remove("fade-out");
    },500);
},3000);