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
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".menu-item").forEach((item) => {
    const shtoBtn = item.querySelector(".btn-shto");

    if (shtoBtn) {
      shtoBtn.addEventListener("click", () => {
        const name = item.dataset.name;
        const price = parseFloat(item.dataset.price);

        const currentOrder = JSON.parse(localStorage.getItem("dardanumOrder")) || [];
        currentOrder.push({ name, price });
        localStorage.setItem("dardanumOrder", JSON.stringify(currentOrder));

        alert("U shtua në shportë: " + name);
      });
    }
  });
});
const categorySelect = document.getElementById("category");

categorySelect.addEventListener("change", function () {
  if (this.value) {
    window.location.href = this.value;
  }
});